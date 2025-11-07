import React from 'react'

export default function DebugLoader() {
  return (
    <div className="w-screen h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-black flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold text-white mb-2">PurpleVerse</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>
        <p className="text-gray-300 text-lg">Loading Monad dApp Discovery World...</p>
        
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>

        <div className="mt-8 space-y-2 text-sm">
          <div className="text-green-400">✓ React & Tailwind CSS loaded</div>
          <div className="text-yellow-400">● Loading 3D environment...</div>
          <div className="text-gray-500">● Initializing dApp data...</div>
        </div>
      </div>
    </div>
  )
}