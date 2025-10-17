"use client"
import { useMemo } from 'react'
import { cn } from '../lib/utils'

export function ReadonlyGallery({ data }: { data: any }) {
  const assets = useMemo(() => Array.isArray(data?.assets) ? data.assets : [], [data])
  if (assets.length === 0) {
    return <div className="container-page py-10 text-gray-500">Nothing shared yet.</div>
  }
  return (
    <div className="container-page py-6">
      <div className={cn('grid gap-4','grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5')}>
        {assets.map((asset: any) => (
          <div key={asset.id} className="rounded-lg overflow-hidden border">
            {asset.type === 'image' ? (
              <img src={asset.url} alt={asset.name} className="w-full h-40 object-cover"/>
            ) : (
              <video src={asset.url} className="w-full h-40 object-cover" controls/>
            )}
            <div className="p-2 text-sm flex items-center justify-between">
              <span className="truncate" title={asset.name}>{asset.name}</span>
              <span className="badge">{asset.type}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
