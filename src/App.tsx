import React, { useState, useEffect } from 'react'
import { Settings, Plus, Search, Monitor, Moon, Sun } from 'lucide-react'
import Header from './components/Header'
import ProfileTabs from './components/ProfileTabs'
import LinkGrid from './components/LinkGrid'
import ToolsPanel from './components/ToolsPanel'
import SettingsDialog from './components/SettingsDialog'
import CreateLinkDialog from './components/CreateLinkDialog'
import { AppLink, Profile, AppSettings } from './types'
import { defaultLinks, defaultProfiles, defaultSettings } from './data'

function App() {
  const [profiles, setProfiles] = useState<Profile[]>(defaultProfiles)
  const [activeProfile, setActiveProfile] = useState(0)
  const [links, setLinks] = useState<AppLink[]>(defaultLinks)
  const [settings, setSettings] = useState<AppSettings>(defaultSettings)
  const [showSettings, setShowSettings] = useState(false)
  const [showCreateLink, setShowCreateLink] = useState(false)
  const [showTools, setShowTools] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark')
  }, [settings.theme])

  const filteredLinks = links.filter(link => 
    link.profileId === profiles[activeProfile]?.id &&
    link.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCreateLink = (linkData: Omit<AppLink, 'id'>) => {
    const newLink: AppLink = {
      ...linkData,
      id: Date.now().toString()
    }
    setLinks([...links, newLink])
    setShowCreateLink(false)
  }

  const handleDeleteLink = (linkId: string) => {
    setLinks(links.filter(link => link.id !== linkId))
  }

  const handleCreateProfile = (name: string) => {
    const newProfile: Profile = {
      id: Date.now().toString(),
      name,
      color: '#3b82f6'
    }
    setProfiles([...profiles, newProfile])
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      settings.theme === 'dark' 
        ? 'bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 to-purple-50 text-gray-900'
    }`}>
      <Header 
        onShowSettings={() => setShowSettings(true)}
        onShowTools={() => setShowTools(true)}
        settings={settings}
        onThemeToggle={() => setSettings({
          ...settings, 
          theme: settings.theme === 'dark' ? 'light' : 'dark'
        })}
      />

      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Rechercher des liens..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-80 rounded-lg border border-gray-200 dark:border-gray-700 
                         bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-all duration-200"
            />
          </div>
          <button
            onClick={() => setShowCreateLink(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg
                       hover:bg-primary-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-4 h-4" />
            Ajouter un lien
          </button>
        </div>

        <ProfileTabs
          profiles={profiles}
          activeProfile={activeProfile}
          onProfileChange={setActiveProfile}
          onCreateProfile={handleCreateProfile}
        />

        <LinkGrid
          links={filteredLinks}
          onDeleteLink={handleDeleteLink}
          settings={settings}
        />
      </div>

      <ToolsPanel 
        isOpen={showTools}
        onClose={() => setShowTools(false)}
        settings={settings}
      />

      <SettingsDialog
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onSettingsChange={setSettings}
      />

      <CreateLinkDialog
        isOpen={showCreateLink}
        onClose={() => setShowCreateLink(false)}
        onCreateLink={handleCreateLink}
        profileId={profiles[activeProfile]?.id}
      />
    </div>
  )
}

export default App