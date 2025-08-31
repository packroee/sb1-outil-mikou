import React, { useState } from 'react'
import { Copy, Check } from 'lucide-react'

const ColorPicker: React.FC = () => {
  const [selectedColor, setSelectedColor] = useState('#3b82f6')
  const [copiedValue, setCopiedValue] = useState<string | null>(null)

  const copyToClipboard = (value: string, type: string) => {
    navigator.clipboard.writeText(value)
    setCopiedValue(type)
    setTimeout(() => setCopiedValue(null), 2000)
  }

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null
  }

  const rgb = hexToRgb(selectedColor)

  const popularColors = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', 
    '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Sélecteur de couleurs</h3>
      
      <div className="flex items-center gap-4">
        <input
          type="color"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="w-20 h-20 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer"
        />
        <div className="flex-1">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-12 text-sm font-medium">HEX:</span>
              <div className="flex items-center gap-2">
                <code className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm">
                  {selectedColor.toUpperCase()}
                </code>
                <button
                  onClick={() => copyToClipboard(selectedColor.toUpperCase(), 'hex')}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  {copiedValue === 'hex' ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            
            {rgb && (
              <div className="flex items-center gap-3">
                <span className="w-12 text-sm font-medium">RGB:</span>
                <div className="flex items-center gap-2">
                  <code className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm">
                    rgb({rgb.r}, {rgb.g}, {rgb.b})
                  </code>
                  <button
                    onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, 'rgb')}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    {copiedValue === 'rgb' ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-3">Couleurs populaires</h4>
        <div className="grid grid-cols-4 gap-3">
          {popularColors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className="w-full h-12 rounded-lg border-2 transition-all duration-200 hover:scale-105"
              style={{ 
                backgroundColor: color,
                borderColor: selectedColor === color ? '#374151' : 'transparent'
              }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ColorPicker