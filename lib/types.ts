export type AssetType = 'image' | 'video'

export interface CommentEntry {
  id: string
  text: string
  createdAt: number
}

export interface Folder {
  id: string
  name: string
  createdAt: number
}

export interface Asset {
  id: string
  name: string
  type: AssetType
  url: string
  width?: number
  height?: number
  durationSec?: number
  createdAt: number
  updatedAt: number
  tags: string[]
  notes?: string
  folderId?: string
  comments?: CommentEntry[]
}

export interface WorkspaceData {
  assets: Asset[]
  folders: Folder[]
  currentFolderId?: string
}
