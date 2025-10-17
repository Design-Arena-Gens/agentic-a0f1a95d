import { decompressFromEncodedURIComponent } from '../../../lib/share'
import { ReadonlyGallery } from '../../../components/ReadonlyGallery'

export default function SharedPage({ params }: { params: { encoded: string } }) {
  const data = decompressFromEncodedURIComponent(params.encoded)
  return <ReadonlyGallery data={data} />
}
