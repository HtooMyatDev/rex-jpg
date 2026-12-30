import { getGalleryPayload } from './_r2Gallery.js'

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET')
        res.status(405).json({ error: 'Method not allowed' })
        return
    }

    try {
        const payload = await getGalleryPayload(process.env)
        const shouldBypassCache = Boolean(req.query?.refresh)
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader(
            'Cache-Control',
            shouldBypassCache
                ? 'no-store'
                : 'public, s-maxage=60, stale-while-revalidate=300',
        )
        res.status(200).json(payload)
    } catch (err) {
        console.error('/api/photos error:', err)
        res.status(500).json({
            error:
                err instanceof Error
                    ? err.message
                    : 'Failed to load photos from Cloudflare R2',
        })
    }
}
