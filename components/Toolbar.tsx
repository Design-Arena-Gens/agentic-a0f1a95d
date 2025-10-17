"use client"
import { useRef } from 'react'
import { Upload, Search, List, LayoutGrid, Share2, Download } from 'lucide-react'
import { useWorkspace } from '../lib/store'
import { compressToEncodedURIComponent } from '../lib/share'

export function Toolbar() {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { addAssets, toggleViewMode, viewMode, exportWorkspace, workspace } = useWorkspace()

  const onUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return
    const assets: Array<{ name: string; type: 'image'|'video'; url: string; width?: number; height?: number; durationSec?: number }> = []
    Array.from(files).forEach(file => {
      const url = URL.createObjectURL(file)
      const type = file.type.startsWith('video') ? 'video' : 'image'
      assets.push({ name: file.name, type, url })
    })
    addAssets(assets)
  }

  return (
    <div className="border-b border-gray-200 dark:border-gray-800">
      <div className="container-page py-3 flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
          <input className="input pl-9" placeholder="Search assets, folders, tags..." onChange={(e) => (useWorkspace as any).getState().setQuery(e.target.value)} />
        </div>
        <button className="btn" onClick={toggleViewMode}>{viewMode === 'grid' ? <List size={16}/> : <LayoutGrid size={16}/>} {viewMode === 'grid' ? 'List' : 'Grid'}</button>
        <button className="btn" onClick={() => exportWorkspace()}><Download size={16}/> Export</button>
        <button className="btn btn-primary" onClick={() => fileInputRef.current?.click()}><Upload size={16}/> Upload</button>
        <input ref={fileInputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={(e) => onUpload(e.target.files)} />
        <a className="btn" href={`/s/${compressToEncodedURIComponent(workspace)}`} target="_blank" rel="noreferrer"><Share2 size={16}/> Share</a>
      </div>
    </div>
  )
}
