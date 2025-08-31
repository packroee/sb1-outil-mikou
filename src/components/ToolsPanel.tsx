import React, { useState } from 'react'
import { X, Palette, Clock, FileText, Calculator } from 'lucide-react'
import { AppSettings } from '../types'
import ColorPicker from './tools/ColorPicker'
import Timer from './tools/Timer'
import Notes from './tools/Notes'
import CalculatorTool from './tools/Calculator'

interface ToolsPanelProps {
  isOpen: boolean
  onClose: () => void
  settings: AppSettings
}

const tools = [
  { id: 'colorpicker', name: 'Sélecteur de couleurs', icon: Palette, component: ColorPicker },
  { id: 'timer', name: 'Minuteur', icon: Clock, component: Timer },
  { id: 'notes', name: 'Notes', icon: FileText, component: Notes },
  { id: 'calculator', name: 'Calculatrice', icon: Calculator, component: CalculatorTool }
]

const ToolsPanel: React.FC<ToolsPanelProps> = ({ isOpen, onClose, settings }) => {
  const [activeTool, setActiveTool] = useState<string | null>(null)

  if (!isOpen) return null

  const ActiveToolComponent = activeTool ? 
    tools.find(tool => tool.id === activeTool)?.component : null

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full mx-4 
                     max-h-[90vh] overflow-hidden animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold">Boîte à outils</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex h-96">
          <div className="w-64 border-r border-gray-200 dark:border-gray-700 p-4">
            <div className="space-y-2">
              {tools.map((tool) => {
                const Icon = tool.icon
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTool(tool.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-left
                              transition-colors duration-200 ${
                      activeTool === tool.id
                        ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tool.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex-1 p-6">
            {ActiveToolComponent ? (
              <ActiveToolComponent />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
                <div className="text-center">
                  <Palette className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Sélectionnez un outil dans la liste</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ToolsPanel