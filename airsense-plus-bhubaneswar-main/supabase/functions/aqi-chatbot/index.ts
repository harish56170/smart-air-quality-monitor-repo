import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.75.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, conversationId } = await req.json();
    
    if (!message) {
      throw new Error('No message provided');
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY not configured');
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const authHeader = req.headers.get('Authorization');
    let userId = null;
    
    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const { data: { user } } = await supabaseClient.auth.getUser(token);
      userId = user?.id;
    }

    // Get conversation history
    let currentConversationId = conversationId;
    
    if (!currentConversationId) {
      // Create new conversation
      const { data: newConv } = await supabaseClient
        .from('chat_conversations')
        .insert({ user_id: userId, title: message.substring(0, 50) })
        .select()
        .single();
      currentConversationId = newConv?.id;
    }

    // Get conversation history
    const { data: history } = await supabaseClient
      .from('chat_messages')
      .select('*')
      .eq('conversation_id', currentConversationId)
      .order('created_at', { ascending: true });

    // Build messages array for AI
    const messages = [
      {
        role: 'system',
        content: `You are an expert air quality and health advisor. Help users understand:
1. AQI (Air Quality Index) levels and what they mean
2. Health precautions for different AQI levels
3. Diseases that can be caused or worsened by poor air quality
4. Recommended medications and treatments (always advise consulting a doctor)
5. Protective measures and lifestyle adjustments

AQI Categories:
- Good (0-50): Air quality is satisfactory
- Moderate (51-100): Acceptable for most, but sensitive people should be cautious
- Unhealthy for Sensitive Groups (101-150): Children, elderly, and people with respiratory issues should limit outdoor exposure
- Unhealthy (151-200): Everyone should reduce outdoor activities
- Very Unhealthy (201-300): Everyone should avoid outdoor activities
- Hazardous (301+): Health alert, everyone should stay indoors

Provide specific, actionable advice based on AQI levels. Always recommend consulting healthcare professionals for medical conditions.`
      },
      ...(history || []).map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      {
        role: 'user',
        content: message
      }
    ];

    // Call Lovable AI
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: messages,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI API error:', response.status, errorText);
      throw new Error(`AI chat failed: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    // Save messages to database
    await supabaseClient.from('chat_messages').insert([
      {
        conversation_id: currentConversationId,
        role: 'user',
        content: message
      },
      {
        conversation_id: currentConversationId,
        role: 'assistant',
        content: aiResponse
      }
    ]);

    return new Response(
      JSON.stringify({
        response: aiResponse,
        conversationId: currentConversationId,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error: any) {
    console.error('Error in aqi-chatbot:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
