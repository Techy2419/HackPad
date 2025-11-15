import { ExternalLink, Key } from 'lucide-react'

export default function ApiKeySetup() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-6">
        <div className="flex items-start gap-3">
          <Key className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-lg font-semibold text-yellow-900 mb-2">
              Gemini API Key Required
            </h2>
            <p className="text-yellow-800 text-sm mb-4">
              SnapTutor uses Google's Gemini AI to analyze homework problems. You'll need a free API key to get started.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <span className="font-semibold text-yellow-900 min-w-[20px]">1.</span>
                <div>
                  <span className="text-yellow-800">Get your free API key from </span>
                  <a
                    href="https://makersuite.google.com/app/apikey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center gap-1"
                  >
                    Google AI Studio
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-semibold text-yellow-900 min-w-[20px]">2.</span>
                <div className="text-yellow-800">
                  Create a <code className="bg-yellow-100 px-1 py-0.5 rounded">.env</code> file in the project root
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-semibold text-yellow-900 min-w-[20px]">3.</span>
                <div className="text-yellow-800">
                  Add your key:
                  <div className="mt-2 bg-yellow-900 text-yellow-50 p-3 rounded font-mono text-xs overflow-x-auto">
                    VITE_GEMINI_API_KEY=your_api_key_here
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="font-semibold text-yellow-900 min-w-[20px]">4.</span>
                <div className="text-yellow-800">
                  Restart the dev server: <code className="bg-yellow-100 px-1 py-0.5 rounded">npm run dev</code>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-yellow-300">
              <p className="text-xs text-yellow-700">
                <strong>Note:</strong> Gemini API has a free tier with generous limits. Your API key stays on your device and is never stored on our servers.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="font-semibold text-gray-800 mb-3">Why Gemini AI?</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-blue-600">✓</span>
            <span>Vision API reads handwriting, diagrams, and equations</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">✓</span>
            <span>Fast responses for real-time tutoring</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600">✓</span>
            <span>Designed to teach, not just solve</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
