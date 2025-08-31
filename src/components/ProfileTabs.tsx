import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Profile } from '../types'

interface ProfileTabsProps {
  profiles: Profile[]
  activeProfile: number
  onProfileChange: (index: number) => void
  onCreateProfile: (name: string) => void
}

const ProfileTabs: React.FC<ProfileTabsProps> = ({
  profiles,
  activeProfile,
  onProfileChange,
  onCreateProfile
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newProfileName, setNewProfileName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newProfileName.trim()) {
      onCreateProfile(newProfileName.trim())
      setNewProfileName('')
      setShowCreateForm(false)
    }
  }

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        {profiles.map((profile, index) => (
          <button
            key={profile.id}
            onClick={() => onProfileChange(index)}
            className={`profile-tab flex-shrink-0 ${
              index === activeProfile ? 'active' : ''
            }`}
            style={{
              borderBottom: index === activeProfile 
                ? `3px solid ${profile.color}` 
                : 'none'
            }}
          >
            <div className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: profile.color }}
              />
              <span className="font-medium">{profile.name}</span>
            </div>
          </button>
        ))}
        
        {!showCreateForm ? (
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-gray-700 
                      dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Nouveau profil</span>
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={newProfileName}
              onChange={(e) => setNewProfileName(e.target.value)}
              placeholder="Nom du profil"
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 
                        rounded bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 
                        focus:ring-primary-500"
              autoFocus
            />
            <button
              type="submit"
              className="p-1 text-green-600 hover:text-green-700"
            >
              ✓
            </button>
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false)
                setNewProfileName('')
              }}
              className="p-1 text-red-600 hover:text-red-700"
            >
              <X className="w-3 h-3" />
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default ProfileTabs