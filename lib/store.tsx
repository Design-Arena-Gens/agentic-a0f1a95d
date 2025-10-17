"use client"
import { useEffect, useMemo, useState } from 'react'
import { create } from 'zustand'
import { Asset, WorkspaceData, Folder, CommentEntry } from './types'
import { uid } from './utils'

interface WorkspaceState {
  workspace: WorkspaceData
  viewMode: 'grid' | 'list'
  query: string
  selectedId?: string
  filteredAssets: Asset[]
  // derived helpers
  folders: Folder[]
  currentFolderId?: string
  selectedAsset?: Asset
  // actions
  setQuery: (q: string) => void
  toggleViewMode: () => void
  addAssets: (items: Array<Partial<Asset> & { name: string; type: Asset['type']; url: string }>) => void
  selectAsset: (id: string) => void
  deselect: () => void
  updateAssetMeta: (id: string, updates: Partial<Asset>) => void
  addComment: (id: string, text: string) => void
  deleteAsset: (id: string) => void
  setCurrentFolder: (folderId?: string) => void
  moveAssetToFolder: (id: string, folderId?: string) => void
  createFolder: (name: string) => void
  exportWorkspace: () => void
  importWorkspace: () => void
}

const DEFAULT_DATA: WorkspaceData = { assets: [], folders: [] }

const STORAGE_KEY = 'airinc_workspace_v1'

const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  workspace: DEFAULT_DATA,
  viewMode: 'grid',
  query: '',
  filteredAssets: [],
  folders: [],
  currentFolderId: undefined,
  selectedAsset: undefined,
  setQuery: (q) => set({ query: q }),
  toggleViewMode: () => set(s => ({ viewMode: s.viewMode === 'grid' ? 'list' : 'grid' })),
  addAssets: (items) => set(s => {
    const now = Date.now()
    const newAssets: Asset[] = items.map(item => ({
      id: uid('asset'),
      name: item.name,
      type: item.type,
      url: item.url,
      width: item.width,
      height: item.height,
      durationSec: item.durationSec,
      createdAt: now,
      updatedAt: now,
      tags: [],
      notes: '',
      folderId: s.workspace.currentFolderId,
      comments: []
    }))
    const assets = [...s.workspace.assets, ...newAssets]
    return { workspace: { ...s.workspace, assets } }
  }),
  selectAsset: (id) => set({ selectedId: id, selectedAsset: get().workspace.assets.find(a => a.id === id) }),
  deselect: () => set({ selectedId: undefined, selectedAsset: undefined }),
  updateAssetMeta: (id, updates) => set(s => {
    const assets = s.workspace.assets.map(a => a.id === id ? { ...a, ...updates, updatedAt: Date.now() } : a)
    const selectedAsset = assets.find(a => a.id === s.selectedId)
    return { workspace: { ...s.workspace, assets }, selectedAsset }
  }),
  addComment: (id, text) => set(s => {
    const entry: CommentEntry = { id: uid('c'), text, createdAt: Date.now() }
    const assets = s.workspace.assets.map(a => a.id === id ? { ...a, comments: [...(a.comments || []), entry], updatedAt: Date.now() } : a)
    const selectedAsset = assets.find(a => a.id === s.selectedId)
    return { workspace: { ...s.workspace, assets }, selectedAsset }
  }),
  deleteAsset: (id) => set(s => {
    const assets = s.workspace.assets.filter(a => a.id !== id)
    return { workspace: { ...s.workspace, assets }, selectedId: s.selectedId === id ? undefined : s.selectedId, selectedAsset: s.selectedId === id ? undefined : s.selectedAsset }
  }),
  setCurrentFolder: (folderId) => set(s => ({ workspace: { ...s.workspace, currentFolderId: folderId } })),
  moveAssetToFolder: (id, folderId) => set(s => {
    const assets = s.workspace.assets.map(a => a.id === id ? { ...a, folderId, updatedAt: Date.now() } : a)
    const selectedAsset = assets.find(a => a.id === s.selectedId)
    return { workspace: { ...s.workspace, assets }, selectedAsset }
  }),
  createFolder: (name) => set(s => {
    const folder: Folder = { id: uid('folder'), name, createdAt: Date.now() }
    const folders = [...(s.workspace.folders || []), folder]
    return { workspace: { ...s.workspace, folders }, folders }
  }),
  exportWorkspace: () => {
    const data = JSON.stringify(get().workspace, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'workspace.json'
    a.click()
    URL.revokeObjectURL(url)
  },
  importWorkspace: async () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'application/json'
    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return
      const text = await file.text()
      try {
        const json = JSON.parse(text) as WorkspaceData
        set({ workspace: json, folders: json.folders || [], currentFolderId: json.currentFolderId })
      } catch {}
    }
    input.click()
  },
}))

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false)
  const store = useMemo(() => useWorkspaceStore, [])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as WorkspaceData
        store.setState({ workspace: { assets: parsed.assets || [], folders: parsed.folders || [], currentFolderId: parsed.currentFolderId }, folders: parsed.folders || [], currentFolderId: parsed.currentFolderId })
      }
    } catch {}
    setHydrated(true)
  }, [store])

  useEffect(() => {
    const unsub = store.subscribe((s) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(s.workspace))
      } catch {}
    })
    return () => unsub()
  }, [store])

  useEffect(() => {
    const unsub = store.subscribe((s) => {
      const q = s.query.toLowerCase().trim()
      const folderId = s.workspace.currentFolderId
      const filtered = s.workspace.assets.filter(a => {
        const matchesFolder = folderId ? a.folderId === folderId : true
        const matchesQuery = q ? (a.name.toLowerCase().includes(q) || a.tags.some(t => t.toLowerCase().includes(q))) : true
        return matchesFolder && matchesQuery
      })
      store.setState({ filteredAssets: filtered, folders: s.workspace.folders || [], currentFolderId: folderId, selectedAsset: s.selectedId ? filtered.find(a => a.id === s.selectedId) : s.selectedAsset })
    })
    return () => unsub()
  }, [store])

  useEffect(() => {
    // initialize filteredAssets on mount
    const assets = store.getState().workspace.assets
    store.setState({ filteredAssets: assets })
  }, [store])

  if (!hydrated) return null
  return <>{children}</>
}

export function useWorkspace() {
  return useWorkspaceStore()
}
