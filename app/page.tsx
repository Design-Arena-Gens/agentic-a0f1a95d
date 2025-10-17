import { WorkspaceProvider } from '../lib/store'
import { Sidebar } from '../components/Sidebar'
import { Toolbar } from '../components/Toolbar'
import { Gallery } from '../components/Gallery'
import { AssetDetail } from '../components/AssetDetail'

export default function HomePage() {
  return (
    <WorkspaceProvider>
      <div className="flex h-screen">
        <Sidebar />
        <main className="flex-1 flex flex-col">
          <Toolbar />
          <div className="flex-1 overflow-auto">
            <div className="container-page py-6">
              <Gallery />
            </div>
          </div>
          <AssetDetail />
        </main>
      </div>
    </WorkspaceProvider>
  )
}
