import { useState, useRef, useEffect } from 'react'
import { Camera, Upload, X, Loader2, Send, HelpCircle, RefreshCw } from 'lucide-react'
import { analyzeProblem, detectSubject, continueConversation } from './services/gemini'

function App() {
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [messages, setMessages] = useState([])
  const [subject, setSubject] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState(null)
  const [userInput, setUserInput] = useState('')
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const messagesEndRef = useRef(null)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const clearImage = () => {
    setImage(null)
    setImagePreview(null)
    setMessages([])
    setSubject('')
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    if (cameraInputRef.current) cameraInputRef.current.value = ''
  }

  // Analyze the problem when image is uploaded
  useEffect(() => {
    if (imagePreview) {
      analyzeUploadedProblem()
    }
  }, [imagePreview])

  const analyzeUploadedProblem = async () => {
    setIsAnalyzing(true)
    setError(null)

    try {
      // Detect subject and analyze problem in parallel
      const [subjectResult, tutorResponse] = await Promise.all([
        detectSubject(imagePreview),
        analyzeProblem(imagePreview)
      ])

      setSubject(subjectResult)
      setMessages([
        {
          role: 'assistant',
          content: tutorResponse
        }
      ])
    } catch (err) {
      console.error('Error analyzing problem:', err)
      setError(err.message || 'Failed to analyze problem. Please check your API key and try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (e) => {
    e?.preventDefault()

    if (!userInput.trim() || isSending) return

    const userMessage = userInput.trim()
    setUserInput('')
    setIsSending(true)
    setError(null)

    // Add user message to chat
    const updatedMessages = [
      ...messages,
      {
        role: 'user',
        content: userMessage
      }
    ]
    setMessages(updatedMessages)

    try {
      // Convert to Gemini format for conversation history
      const conversationHistory = updatedMessages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }))

      const response = await continueConversation(conversationHistory, imagePreview)

      setMessages([
        ...updatedMessages,
        {
          role: 'assistant',
          content: response
        }
      ])
    } catch (err) {
      console.error('Error sending message:', err)
      setError(err.message || 'Failed to send message. Please try again.')
      // Remove the user message if failed
      setMessages(messages)
      setUserInput(userMessage)
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                SnapTutor
              </h1>
              <p className="text-sm text-gray-600 mt-1">Your AI tutor that teaches, not solves</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 sm:px-6">
        {!imagePreview ? (
          /* Upload Area */
          <div className="flex flex-col items-center justify-center min-h-[500px]">
            <div className="w-full max-w-md">
              <div className="bg-white rounded-2xl shadow-lg border-2 border-dashed border-gray-300 p-8 sm:p-12 text-center hover:border-blue-400 transition-colors">
                <div className="mb-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-10 h-10 text-blue-600" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    Upload Your Problem
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Take a photo or upload an image of your homework problem
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Camera Button */}
                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Camera className="w-5 h-5" />
                    Take Photo
                  </button>
                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  {/* Upload Button */}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3 px-6 rounded-lg border-2 border-gray-300 transition-colors flex items-center justify-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    Upload Image
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Info Cards */}
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-2xl mb-1">📐</div>
                  <div className="text-xs text-gray-600">Math</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-2xl mb-1">🔬</div>
                  <div className="text-xs text-gray-600">Science</div>
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm">
                  <div className="text-2xl mb-1">📚</div>
                  <div className="text-xs text-gray-600">More</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Image Preview Area */
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-800">Your Problem</h3>
                <button
                  onClick={clearImage}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Clear image"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <img
                src={imagePreview}
                alt="Uploaded problem"
                className="w-full rounded-lg border border-gray-200"
              />
            </div>

            {/* Subject Badge */}
            {subject && !isAnalyzing && (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {subject}
                </span>
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-red-800 text-sm">{error}</p>
                <button
                  onClick={clearImage}
                  className="mt-2 text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  Try another problem
                </button>
              </div>
            )}

            {/* Messages Area */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col" style={{ maxHeight: '600px' }}>
              <div className="flex-1 overflow-y-auto p-6">
                {isAnalyzing ? (
                  <div className="flex flex-col items-center justify-center h-full py-12">
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                    <p className="text-gray-600 font-medium">Analyzing your problem...</p>
                    <p className="text-gray-500 text-sm mt-1">This may take a few seconds</p>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center text-gray-500 py-12">
                    <p>Waiting for analysis...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                            message.role === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {message.content}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {/* Chat Input */}
              {!isAnalyzing && messages.length > 0 && (
                <div className="border-t border-gray-200 p-4">
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your answer or ask for help..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      disabled={isSending}
                    />
                    <button
                      type="submit"
                      disabled={!userInput.trim() || isSending}
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                    >
                      {isSending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
