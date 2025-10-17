"use client"
import { useWorkspace } from '../lib/store'
import { cn } from '../lib/utils'

export function Gallery() {
  const { filteredAssets, viewMode, selectAsset, selectedId } = useWorkspace()

  if (filteredAssets.length === 0) {
    return (
      <div className="text-center text-gray-500 py-24">Upload images or videos to get started.</div>
    )
  }

  return (
    <div className={cn('grid gap-4', viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5' : 'grid-cols-1')}> 
      {filteredAssets.map(asset => (
        <button key={asset.id} className={cn('group relative rounded-lg overflow-hidden border border-transparent hover:border-brand-500 text-left', selectedId===asset.id && 'ring-2 ring-brand-500')} onClick={() => selectAsset(asset.id)}>
          {asset.type === 'image' ? (
            <img src={asset.url} alt={asset.name} className="w-full h-40 object-cover"/>
          ) : (
            <video src={asset.url} className="w-full h-40 object-cover"/>
          )}
          <div className="p-2 text-sm flex items-center justify-between">
            <span className="truncate" title={asset.name}>{asset.name}</span>
            <span className="badge">{asset.type}</span>
          </div>
        </button>
      ))}
    </div>
  )
}
