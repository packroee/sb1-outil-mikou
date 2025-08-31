import React, { useState } from 'react'
import { X } from 'lucide-react'
import { AppLink } from '../types'

interface CreateLinkDialogProps {
  isOpen: boolean
  onClose: () => void
  onCreateLink: (link: Omit<AppLink, 'id'>) => void
  profileId: string
}

const CreateLinkDialog: React.FC<CreateLinkDialogProps> = ({
  isOpen,
  onClose,
  onCreateLink,
  profileId
}) => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    icon: '🔗',
    type: 'website' as const,
    color: '#3b82f6'
  })

  const popularIcons = ['🌐', '📧', '💻', '📁', '🎵', '🎬', '📊', '🎮', '📱', '⚡', '🔧', '📝']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.url) {
      onCreateLink({
        ...formData,
        profileId
      })
      setFormData({
        name: '',
        url: '',
        icon: '🔗',
        type: 'website',
        color: '#3b82f6'
      })
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full mx-4 animate-scale-in">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold">Ajouter un lien</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Nom</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg
                        bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Nom du lien"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">URL</label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg
                        bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="https://example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Icône</label>
            <div className="grid grid-cols-6 gap-2 mb-3">
              {popularIcons.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon })}
                  className={`p-3 text-2xl border-2 rounded-lg transition-all duration-200 ${
                    formData.icon === icon
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg
                        bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Ou tapez un emoji..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg
                        bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500"
            >
              <option value="website">Site web</option>
              <option value="application">Application</option>
              <option value="folder">Dossier</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Couleur</label>
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-full h-12 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 
                        text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 
                        dark:hover:bg-gray-700 transition-colors duration-200"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-primary-600 text-white rounded-lg 
                        hover:bg-primary-700 transition-colors duration-200 shadow-lg"
            >
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateLinkDialog