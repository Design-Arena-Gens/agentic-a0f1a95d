"use client"
import Link from 'next/link'
import { Plus, Folder, FolderPlus, Settings, UploadCloud, SunMedium, Moon, Share2 } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useWorkspace } from '../lib/store'

export function Sidebar() {
  const { theme, setTheme } = useTheme()
  const { createFolder, importWorkspace, folders, setCurrentFolder, workspace } = useWorkspace()

  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-800 p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="font-semibold">Air.inc</span>
        <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <SunMedium size={16} /> : <Moon size={16} />}
        </button>
      </div>

      <div className="flex gap-2">
        <button className="btn btn-primary w-full" onClick={() => createFolder('New Folder')}><FolderPlus size={16}/> New Folder</button>
      </div>

      <nav className="flex-1">
        <ul className="space-y-1 text-sm">
          <li>
            <button onClick={() => setCurrentFolder(undefined)} className="w-full text-left flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
              All assets
            </button>
          </li>
          {folders.map(f => (
            <li key={f.id}>
              <button onClick={() => setCurrentFolder(f.id)} className="w-full text-left flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                <Folder size={16}/> {f.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto space-y-2">
        <button className="btn w-full" onClick={importWorkspace}><UploadCloud size={16}/> Import JSON</button>
        <Link className="btn w-full" href="/s" prefetch={false}><Share2 size={16}/> Share</Link>
        <button className="btn w-full"><Settings size={16}/> Settings</button>
      </div>
    </aside>
  )
}
