import React, { useState, useEffect } from 'react'
import { Save, FileText, Trash2 } from 'lucide-react'

interface Note {
  id: string
  title: string
  content: string
  createdAt: Date
}

const Notes: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([])
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    const savedNotes = localStorage.getItem('desktop-launcher-notes')
    if (savedNotes) {
      const parsedNotes = JSON.parse(savedNotes).map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt)
      }))
      setNotes(parsedNotes)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('desktop-launcher-notes', JSON.stringify(notes))
  }, [notes])

  const handleSave = () => {
    if (!title.trim()) return

    if (activeNote) {
      setNotes(notes.map(note => 
        note.id === activeNote 
          ? { ...note, title: title.trim(), content: content.trim() }
          : note
      ))
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date()
      }
      setNotes([newNote, ...notes])
      setActiveNote(newNote.id)
    }
  }

  const handleNewNote = () => {
    setActiveNote(null)
    setTitle('')
    setContent('')
  }

  const handleSelectNote = (note: Note) => {
    setActiveNote(note.id)
    setTitle(note.title)
    setContent(note.content)
  }

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter(note => note.id !== noteId))
    if (activeNote === noteId) {
      handleNewNote()
    }
  }

  return (
    <div className="space-y-4 h-full">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Notes</h3>
        <button
          onClick={handleNewNote}
          className="px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700
                    transition-colors duration-200 text-sm"
        >
          Nouvelle note
        </button>
      </div>

      <div className="flex gap-4 h-80">
        <div className="w-1/3 border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
          <div className="p-3 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
            <h4 className="font-medium text-sm">Mes notes</h4>
          </div>
          <div className="overflow-y-auto h-64">
            {notes.length === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Aucune note</p>
              </div>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => handleSelectNote(note)}
                  className={`p-3 border-b border-gray-100 dark:border-gray-700 cursor-pointer
                            hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 ${
                    activeNote === note.id ? 'bg-primary-50 dark:bg-primary-900' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h5 className="font-medium text-sm truncate">{note.title}</h5>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {note.createdAt.toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteNote(note.id)
                      }}
                      className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded text-red-500 
                                hover:text-red-600 transition-colors duration-200"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex-1 space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre de la note..."
            className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg
                      bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Contenu de votre note..."
            className="w-full h-48 p-3 border border-gray-300 dark:border-gray-600 rounded-lg
                      bg-white dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent
                      resize-none"
          />
          
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg
                      hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed
                      transition-colors duration-200"
          >
            <Save className="w-4 h-4" />
            Sauvegarder
          </button>
        </div>
      </div>
    </div>
  )
}

export default Notes