export interface AppLink {
  id: string
  name: string
  url: string
  icon: string
  profileId: string
  type: 'website' | 'application' | 'folder'
  color?: string
}

export interface Profile {
  id: string
  name: string
  color: string
}

export interface AppSettings {
  theme: 'light' | 'dark'
  fontSize: 'small' | 'medium' | 'large'
  backgroundColor: string
  accentColor: string
  gridSize: 'small' | 'medium' | 'large'
  showLabels: boolean
}

export interface Tool {
  id: string
  name: string
  icon: string
  component: React.ComponentType<any>
}