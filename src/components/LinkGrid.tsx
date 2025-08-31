import React from 'react'
import { ExternalLink, Trash2 } from 'lucide-react'
import { AppLink, AppSettings } from '../types'

interface LinkGridProps {
  links: AppLink[]
  onDeleteLink: (linkId: string) => void
  settings: AppSettings
}

const LinkGrid: React.FC<LinkGridProps> = ({ links, onDeleteLink, settings }) => {
  const gridCols = {
    small: 'grid-cols-8',
    medium: 'grid-cols-6',
    large: 'grid-cols-4'
  }

  const iconSize = {
    small: 'w-12 h-12 text-lg',
    medium: 'w-16 h-16 text-2xl',
    large: 'w-20 h-20 text-3xl'
  }

  const handleLinkClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="animate-fade-in">
      {links.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 
                         rounded-full flex items-center justify-center">
            <ExternalLink className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Aucun lien dans ce profil
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            Cliquez sur "Ajouter un lien" pour commencer
          </p>
        </div>
      ) : (
        <div className={`grid ${gridCols[settings.gridSize]} gap-6`}>
          {links.map((link) => (
            <div
              key={link.id}
              className="group relative animate-scale-in"
            >
              <div
                onClick={() => handleLinkClick(link.url)}
                className={`app-icon ${iconSize[settings.gridSize]} relative overflow-hidden`}
                style={{ 
                  background: link.color || 'linear-gradient(135deg, #3b82f6, #8b5cf6)' 
                }}
              >
                <span className="relative z-10">{link.icon}</span>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 
                               transition-opacity duration-200" />
              </div>
              
              {settings.showLabels && (
                <p className="text-center mt-2 text-sm font-medium truncate px-1">
                  {link.name}
                </p>
              )}
              
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteLink(link.id)
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full
                          flex items-center justify-center opacity-0 group-hover:opacity-100
                          transition-opacity duration-200 hover:bg-red-600 shadow-lg"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LinkGrid