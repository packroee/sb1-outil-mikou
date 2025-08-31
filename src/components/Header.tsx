import React from 'react'
import { Settings, Wrench, Monitor, Moon, Sun } from 'lucide-react'
import { AppSettings } from '../types'

interface HeaderProps {
  onShowSettings: () => void
  onShowTools: () => void
  settings: AppSettings
  onThemeToggle: () => void
}

const Header: React.FC<HeaderProps> = ({ 
  onShowSettings, 
  onShowTools, 
  settings,
  onThemeToggle 
}) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 
                      border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 
                           rounded-lg flex items-center justify-center">
              <Monitor className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 
                          bg-clip-text text-transparent">
              Desktop Launcher
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onThemeToggle}
              className="toolbar-button"
              title="Changer le thème"
            >
              {settings.theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
            
            <button
              onClick={onShowTools}
              className="toolbar-button"
              title="Outils"
            >
              <Wrench className="w-5 h-5" />
            </button>
            
            <button
              onClick={onShowSettings}
              className="toolbar-button"
              title="Paramètres"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header