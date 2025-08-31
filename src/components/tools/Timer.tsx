import React, { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

const Timer: React.FC = () => {
  const [time, setTime] = useState(300) // 5 minutes par défaut
  const [isRunning, setIsRunning] = useState(false)
  const [inputMinutes, setInputMinutes] = useState(5)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null
    
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime(time => time - 1)
      }, 1000)
    } else if (time === 0) {
      setIsRunning(false)
      // Notification sonore (si possible)
      if ('Notification' in window) {
        new Notification('Minuteur terminé !', {
          body: 'Le temps est écoulé.',
          icon: '/favicon.ico'
        })
      }
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, time])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleStart = () => {
    setIsRunning(!isRunning)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(inputMinutes * 60)
  }

  const handleSetTime = () => {
    setTime(inputMinutes * 60)
    setIsRunning(false)
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Minuteur</h3>
      
      <div className="text-center">
        <div className="text-6xl font-mono font-bold mb-6 text-primary-600 dark:text-primary-400">
          {formatTime(time)}
        </div>
        
        <div className="flex items-center justify-center gap-4 mb-6">
          <button
            onClick={handleStart}
            className={`p-4 rounded-full transition-colors duration-200 shadow-lg ${
              isRunning 
                ? 'bg-red-500 hover:bg-red-600 text-white' 
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </button>
          
          <button
            onClick={handleReset}
            className="p-4 rounded-full bg-gray-500 hover:bg-gray-600 text-white
                      transition-colors duration-200 shadow-lg"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-3">
          <input
            type="number"
            min="1"
            max="60"
            value={inputMinutes}
            onChange={(e) => setInputMinutes(parseInt(e.target.value) || 1)}
            className="w-20 p-2 text-center border border-gray-300 dark:border-gray-600 rounded-lg
                      bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">minutes</span>
          <button
            type="button"
            onClick={handleSetTime}
            className="px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700
                      transition-colors duration-200 text-sm"
          >
            Définir
          </button>
        </div>
      </div>

      <div className="text-center">
        <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
          time === 0 
            ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300' 
            : isRunning 
              ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
        }`}>
          {time === 0 ? 'Terminé !' : isRunning ? 'En cours...' : 'En pause'}
        </div>
      </div>
    </div>
  )
}

export default Timer