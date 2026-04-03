"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Thermometer,
  Droplets,
  Wind,
  LogOut,
  Send,
  TrendingUp,
  BookOpen,
  Zap,
  MessageCircle,
  Crown,
} from "lucide-react"

interface Message {
  id: string
  text: string
  timestamp: Date
}

export default function DashboardPage() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [messageInput, setMessageInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [temperature, setTemperature] = useState(22)
  const [humidity, setHumidity] = useState(65)
  const [airQuality, setAirQuality] = useState(45)
  const [chatbotInput, setChatbotInput] = useState("")
  const [chatbotMessages, setChatbotMessages] = useState<Message[]>([])
  const [scannerResult, setScannerResult] = useState("")
  const [isPremium, setIsPremium] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const loggedIn = localStorage.getItem("isLoggedIn")
    const email = localStorage.getItem("userEmail")

    if (!loggedIn) {
      router.push("/")
    } else {
      setIsLoggedIn(true)
      setUserEmail(email || "")
    }

    // Simulate real-time sensor data updates
    const interval = setInterval(() => {
      setTemperature((prev) => prev + (Math.random() - 0.5) * 2)
      setHumidity((prev) => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 3)))
      setAirQuality((prev) => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 2)))
    }, 3000)

    return () => clearInterval(interval)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    router.push("/")
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (messageInput.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: messageInput,
        timestamp: new Date(),
      }
      setMessages([...messages, newMessage])
      setMessageInput("")
    }
  }

  const handleChatbotMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (chatbotInput.trim()) {
      const userMessage: Message = {
        id: Date.now().toString(),
        text: chatbotInput,
        timestamp: new Date(),
      }
      setChatbotMessages([...chatbotMessages, userMessage])

      // Simulate chatbot response
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "I'm here to help! How can I assist you today?",
          timestamp: new Date(),
        }
        setChatbotMessages((prev) => [...prev, botMessage])
      }, 500)

      setChatbotInput("")
    }
  }

  const handleScan = () => {
    setScannerResult(`Scan completed at ${new Date().toLocaleTimeString()}`)
  }

  const handleUpgradePremium = () => {
    setIsPremium(true)
    localStorage.setItem("isPremium", "true")
  }

  if (!isLoggedIn) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-slate-400 mt-1">Welcome, {userEmail}</p>
          </div>
          <div className="flex gap-3">
            {!isPremium && (
              <Button
                onClick={handleUpgradePremium}
                className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-900 font-semibold"
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade Premium
              </Button>
            )}
            {isPremium && (
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-lg">
                <Crown className="w-4 h-4 text-slate-900" />
                <span className="text-slate-900 font-semibold text-sm">Premium</span>
              </div>
            )}
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Sensor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Temperature Card */}
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-300">Temperature</CardTitle>
                <div className="p-2 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg">
                  <Thermometer className="w-4 h-4 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{temperature.toFixed(1)}°C</div>
              <p className="text-xs text-slate-400 mt-2">Real-time monitoring</p>
              <div className="mt-4 h-1 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, (temperature / 40) * 100)}%` }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Humidity Card */}
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-300">Humidity</CardTitle>
                <div className="p-2 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg">
                  <Droplets className="w-4 h-4 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{humidity.toFixed(1)}%</div>
              <p className="text-xs text-slate-400 mt-2">Moisture level</p>
              <div className="mt-4 h-1 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-cyan-500 transition-all duration-500"
                  style={{ width: `${humidity}%` }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Air Quality Card */}
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-300">Air Quality</CardTitle>
                <div className="p-2 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg">
                  <Wind className="w-4 h-4 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{airQuality.toFixed(1)}</div>
              <p className="text-xs text-slate-400 mt-2">AQI Score</p>
              <div className="mt-4 h-1 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
                  style={{ width: `${airQuality}%` }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trends Section */}
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                <CardTitle className="text-white">Trends</CardTitle>
              </div>
              <CardDescription className="text-slate-400">24-hour monitoring data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Temperature Trend</span>
                  <span className="text-green-400 font-semibold">↑ +2.3°C</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Humidity Trend</span>
                  <span className="text-blue-400 font-semibold">↓ -1.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Air Quality Trend</span>
                  <span className="text-green-400 font-semibold">↑ +3.5</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Religion Section */}
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                <CardTitle className="text-white">Religion & Wellness</CardTitle>
              </div>
              <CardDescription className="text-slate-400">Daily inspiration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-slate-300 text-sm leading-relaxed">
                  "Peace comes from within. Do not seek it without." - Buddha
                </p>
                <div className="pt-3 border-t border-slate-700">
                  <p className="text-xs text-slate-400">Daily Reflection</p>
                  <p className="text-slate-300 text-sm mt-2">
                    Take a moment to appreciate the present moment and find inner peace.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Scanner Section */}
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <CardTitle className="text-white">Scanner</CardTitle>
              </div>
              <CardDescription className="text-slate-400">Device scanning & diagnostics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button
                  onClick={handleScan}
                  className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-900 font-semibold"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Start Scan
                </Button>
                {scannerResult && (
                  <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600">
                    <p className="text-slate-300 text-sm">{scannerResult}</p>
                    <p className="text-xs text-green-400 mt-2">✓ All systems operational</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Chatbot Section */}
          <Card className="border-slate-700 bg-slate-800/50 backdrop-blur flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-green-400" />
                <CardTitle className="text-white">Chatbot Assistant</CardTitle>
              </div>
              <CardDescription className="text-slate-400">AI-powered support</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 space-y-2 mb-4 overflow-y-auto max-h-48">
                {chatbotMessages.length === 0 ? (
                  <p className="text-slate-500 text-sm text-center py-4">Start a conversation</p>
                ) : (
                  chatbotMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-lg p-2 text-sm ${
                        msg.text.includes("here to help")
                          ? "bg-slate-700/50 text-slate-300"
                          : "bg-cyan-500/20 text-cyan-300"
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={handleChatbotMessage} className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Ask me anything..."
                    value={chatbotInput}
                    onChange={(e) => setChatbotInput(e.target.value)}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 text-sm"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Messages Section */}
        <Card className="border-slate-700 bg-slate-800/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white">Messages</CardTitle>
            <CardDescription className="text-slate-400">Send and receive updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-6">
              {/* Messages List */}
              <div className="flex-1">
                <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                  {messages.length === 0 ? (
                    <p className="text-slate-500 text-sm text-center py-8">No messages yet</p>
                  ) : (
                    messages.map((msg) => (
                      <div key={msg.id} className="bg-slate-700/50 rounded-lg p-3 border border-slate-600">
                        <p className="text-white text-sm break-words">{msg.text}</p>
                        <p className="text-xs text-slate-400 mt-1">{msg.timestamp.toLocaleTimeString()}</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Message Input */}
                <form onSubmit={handleSendMessage} className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="Type a message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 text-sm"
                    />
                    <Button
                      type="submit"
                      size="sm"
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
