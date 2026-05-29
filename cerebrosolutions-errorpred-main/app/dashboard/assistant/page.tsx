'use client'

import { Send, MessageCircle, Loader2, Bot, User, Trash2 } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { buildApiUrl } from '@/lib/backend-url'

// Récupérer le userId depuis /api/me
async function fetchUserId() {
  const res = await fetch('/api/me')
  if (!res.ok) return null
  const data = await res.json()
  return data.userId as string
}

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: string
}

const suggestions = [
  'How many active alerts?',
  'List all machines',
  'Alert statistics',
  'Technician performance',
  'Show critical alerts',
  'Production summary',
]

// Clé localStorage isolée par utilisateur ✅
function getChatStorageKey(userId: string) {
  return `andon_chat_messages_${userId}`
}

// Formater le contenu avec markdown basique
function formatMessage(content: string) {
  const lines = content.split('\n')

  return lines.map((line, index) => {
    if (line.match(/^[A-Z]{2,}/) || line.match(/^\*\*[^*]+\*\*$/)) {
      const cleanTitle = line.replace(/\*\*/g, '')
      return (
        <p key={index} className="font-semibold text-primary mt-3 mb-1">
          {cleanTitle}
        </p>
      )
    }

    if (
      line.trim().startsWith('-') ||
      line.trim().startsWith('•') ||
      (line.trim().startsWith('*') && !line.trim().startsWith('**'))
    ) {
      return (
        <p key={index} className="ml-4 text-sm">
          {line}
        </p>
      )
    }

    if (line.trim() === '') {
      return <br key={index} />
    }

    const boldFormatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    return (
      <p
        key={index}
        className="text-sm"
        dangerouslySetInnerHTML={{ __html: boldFormatted }}
      />
    )
  })
}

const WELCOME_MESSAGE: Message = {
  id: '1',
  type: 'assistant',
  content:
    "Hello! I'm your Andon AI assistant. I can help you monitor machines, analyze alerts, check technician performance, and get production statistics. What would you like to know?",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  // ✅ userId initialisé à null — les messages ne sont chargés qu'après sa récupération
  const [userId, setUserId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // ✅ FIX PRINCIPAL — Charger userId EN PREMIER, puis charger les messages liés à ce userId
  useEffect(() => {
    fetchUserId().then((id) => {
      if (!id) return
      setUserId(id)

      // Charger les messages de CE userId uniquement
      const storageKey = getChatStorageKey(id)
      const savedMessages = localStorage.getItem(storageKey)
      if (savedMessages) {
        try {
          const parsed = JSON.parse(savedMessages)
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed)
          }
        } catch (e) {
          console.error('Error loading chat messages:', e)
        }
      } else {
        // Aucun historique pour cet utilisateur → message de bienvenue
        setMessages([WELCOME_MESSAGE])
      }
    })
  }, []) // ← une seule fois au montage

  // ✅ Sauvegarder les messages avec la clé de l'utilisateur connecté
  useEffect(() => {
    if (!userId) return // Attendre que userId soit disponible
    if (messages.length > 1) {
      const storageKey = getChatStorageKey(userId)
      localStorage.setItem(storageKey, JSON.stringify(messages))
    }
  }, [messages, userId])

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (text: string = inputValue) => {
    if (!text.trim() || !userId) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setLoading(true)

    try {
      const response = await fetch(buildApiUrl('/chat/ask'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text, userId }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Response failed')
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: data.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error: any) {
      console.error('Chat error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: `Sorry, an error occurred: ${error.message}. Please try again.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  // ✅ Vider uniquement le chat de l'utilisateur connecté
  const handleClearChat = () => {
    setMessages([WELCOME_MESSAGE])
    if (userId) {
      const storageKey = getChatStorageKey(userId)
      localStorage.removeItem(storageKey)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Bot size={32} className="text-primary" />
            AI Assistant
          </h1>
          <p className="text-muted-foreground mt-1">Get instant answers about your production</p>
        </div>
        {messages.length > 1 && (
          <button
            onClick={handleClearChat}
            className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <Trash2 size={16} />
            Clear chat
          </button>
        )}
      </div>

      {/* Chat Container */}
      <div
        className="flex flex-col bg-card border border-border rounded-lg overflow-hidden"
        style={{ height: 'calc(100vh - 350px)', minHeight: '400px' }}
      >
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`flex items-start gap-2 max-w-[85%] ${
                  message.type === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                {/* Avatar */}
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.type === 'user' ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  {message.type === 'user' ? (
                    <User size={16} className="text-primary-foreground" />
                  ) : (
                    <Bot size={16} className="text-foreground" />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`px-4 py-3 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted text-foreground rounded-bl-none'
                  }`}
                >
                  <div className={message.type === 'assistant' ? 'space-y-1' : ''}>
                    {message.type === 'assistant'
                      ? formatMessage(message.content)
                      : <p className="text-sm">{message.content}</p>}
                  </div>
                  <p
                    className={`text-xs mt-2 ${
                      message.type === 'user'
                        ? 'text-primary-foreground/70'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {message.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-start gap-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <Bot size={16} className="text-foreground" />
                </div>
                <div className="bg-muted rounded-lg rounded-bl-none px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">Analyzing...</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-border p-4 bg-background/50">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask a question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !loading && handleSendMessage()}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-card border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || loading}
              className="px-5 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {loading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <Send size={20} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Quick suggestions</h3>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSendMessage(suggestion)}
              disabled={loading}
              className="px-4 py-2 bg-card border border-border rounded-full text-sm hover:border-primary hover:bg-primary/5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Reference */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <MessageCircle size={20} className="text-primary" />
          What I can help with
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="font-semibold text-foreground mb-2">Monitoring</p>
            <ul className="text-muted-foreground space-y-1">
              <li>• Machine status</li>
              <li>• Active alerts</li>
              <li>• Sensor data</li>
            </ul>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="font-semibold text-foreground mb-2">Maintenance</p>
            <ul className="text-muted-foreground space-y-1">
              <li>• Ongoing interventions</li>
              <li>• Technician performance</li>
              <li>• Failure codes</li>
            </ul>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="font-semibold text-foreground mb-2">Analytics</p>
            <ul className="text-muted-foreground space-y-1">
              <li>• Production statistics</li>
              <li>• Resolution times</li>
              <li>• Failure predictions</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}