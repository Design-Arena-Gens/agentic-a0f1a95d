import LZString from 'lz-string'

export function compressToEncodedURIComponent(obj: unknown): string {
  try {
    return LZString.compressToEncodedURIComponent(JSON.stringify(obj))
  } catch {
    return ''
  }
}

export function decompressFromEncodedURIComponent(encoded: string): any {
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded)
    return json ? JSON.parse(json) : null
  } catch {
    return null
  }
}
