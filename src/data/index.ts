import { AppLink, Profile, AppSettings } from '../types'

export const defaultProfiles: Profile[] = [
  { id: '1', name: 'Travail', color: '#3b82f6' },
  { id: '2', name: 'Personnel', color: '#10b981' },
  { id: '3', name: 'Développement', color: '#8b5cf6' }
]

export const defaultLinks: AppLink[] = [
  {
    id: '1',
    name: 'Gmail',
    url: 'https://gmail.com',
    icon: '📧',
    profileId: '1',
    type: 'website',
    color: '#ea4335'
  },
  {
    id: '2',
    name: 'Google Drive',
    url: 'https://drive.google.com',
    icon: '💾',
    profileId: '1',
    type: 'website',
    color: '#4285f4'
  },
  {
    id: '3',
    name: 'YouTube',
    url: 'https://youtube.com',
    icon: '📺',
    profileId: '2',
    type: 'website',
    color: '#ff0000'
  },
  {
    id: '4',
    name: 'Netflix',
    url: 'https://netflix.com',
    icon: '🎬',
    profileId: '2',
    type: 'website',
    color: '#e50914'
  },
  {
    id: '5',
    name: 'GitHub',
    url: 'https://github.com',
    icon: '🐙',
    profileId: '3',
    type: 'website',
    color: '#181717'
  },
  {
    id: '6',
    name: 'VS Code',
    url: 'https://code.visualstudio.com',
    icon: '💻',
    profileId: '3',
    type: 'application',
    color: '#007acc'
  }
]

export const defaultSettings: AppSettings = {
  theme: 'light',
  fontSize: 'medium',
  backgroundColor: '#ffffff',
  accentColor: '#3b82f6',
  gridSize: 'medium',
  showLabels: true
}