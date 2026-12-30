import dotenv from 'dotenv'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { getGalleryPayload } from './api/_r2Gallery.js'

function r2DevApiPlugin(): Plugin {
    return {
        name: 'r2-dev-api',
        configureServer(server) {
            dotenv.config({ path: '.env.local' })
            dotenv.config()

            server.middlewares.use(async (req, res, next) => {
                const rawUrl = req.url?.split('?')[0] ?? ''
                if (rawUrl !== '/api/photos') {
                    next()
                    return
                }

                if (req.method !== 'GET') {
                    res.statusCode = 405
                    res.setHeader('Allow', 'GET')
                    res.end(JSON.stringify({ error: 'Method not allowed' }))
                    return
                }

                try {
                    const payload = await getGalleryPayload(process.env)
                    res.statusCode = 200
                    res.setHeader('Content-Type', 'application/json; charset=utf-8')
                    res.setHeader('Cache-Control', 'no-store')
                    res.end(JSON.stringify(payload))
                } catch (err) {
                    res.statusCode = 500
                    res.setHeader('Content-Type', 'application/json; charset=utf-8')
                    res.end(
                        JSON.stringify({
                            error:
                                err instanceof Error
                                    ? err.message
                                    : 'Failed to load photos from Cloudflare R2',
                        }),
                    )
                }
            })
        },
    }
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss(), r2DevApiPlugin()],
})
