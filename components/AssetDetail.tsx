"use client"
import { useState } from 'react'
import { useWorkspace } from '../lib/store'
import { X, Tag, StickyNote, MessageSquarePlus, Trash2, FolderPlus } from 'lucide-react'

export function AssetDetail() {
  const { selectedAsset, deselect, updateAssetMeta, addComment, deleteAsset, folders, moveAssetToFolder, createFolder, currentFolderId } = useWorkspace()
  const [comment, setComment] = useState('')

  const asset = selectedAsset
  if (!asset) return null

  const [name, setName] = useState(asset.name)
  const [tagsText, setTagsText] = useState(asset.tags.join(', '))
  const [notes, setNotes] = useState(asset.notes || '')
  const [folderId, setFolderId] = useState(asset.folderId || '')

  const onSave = () => {
    updateAssetMeta(asset.id, {
      name,
      tags: tagsText.split(',').map(t => t.trim()).filter(Boolean),
      notes,
      folderId: folderId || undefined
    })
  }

  return (
    <div className="fixed right-0 top-0 h-full w-full sm:w-[420px] border-l border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-card z-40">
      <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-800">
        <div className="font-semibold truncate pr-2">{asset.name}</div>
        <div className="flex items-center gap-2">
          <button className="btn" onClick={() => { deleteAsset(asset.id); deselect(); }}><Trash2 size={16}/> Delete</button>
          <button className="btn" onClick={deselect}><X size={16}/> Close</button>
        </div>
      </div>

      <div className="p-3 space-y-4 overflow-auto h-[calc(100%-56px)]">
        <div className="aspect-video w-full overflow-hidden rounded-md border">
          {asset.type === 'image' ? (
            <img src={asset.url} alt={asset.name} className="w-full h-full object-contain bg-black/5"/>
          ) : (
            <video src={asset.url} className="w-full h-full object-contain bg-black/5" controls/>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium">Name</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} onBlur={onSave} />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium flex items-center gap-2"><Tag size={14}/> Tags (comma-separated)</label>
          <input className="input" value={tagsText} onChange={(e) => setTagsText(e.target.value)} onBlur={onSave} />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium flex items-center gap-2"><StickyNote size={14}/> Notes</label>
          <textarea className="input h-28" value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={onSave} />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium">Folder</label>
          <div className="flex items-center gap-2">
            <select className="input" value={folderId} onChange={(e) => { setFolderId(e.target.value); }} onBlur={() => { setFolderId(folderId); onSave(); }}>
              <option value="">None</option>
              {folders.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
            <button className="btn" onClick={() => createFolder('New Folder')}><FolderPlus size={16}/> New</button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium flex items-center gap-2"><MessageSquarePlus size={14}/> Comments</label>
          <div className="space-y-2">
            {asset.comments?.map(c => (
              <div key={c.id} className="rounded border border-gray-200 dark:border-gray-800 p-2 text-sm">
                <div className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleString()}</div>
                <div>{c.text}</div>
              </div>
            ))}
            <div className="flex items-center gap-2">
              <input className="input flex-1" placeholder="Add a comment" value={comment} onChange={(e) => setComment(e.target.value)} />
              <button className="btn btn-primary" onClick={() => { if (!comment.trim()) return; addComment(asset.id, comment.trim()); setComment('') }}>Add</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
