import Fastify from 'fastify'
import cors from '@fastify/cors'

const app = Fastify({ logger: true })

await app.register(cors, {
  origin: true,
})

app.get('/health', async () => {
  return { status: 'ok' }
})

app.get('/api/version', async () => {
  return {
    name: 'backend',
    version: '1.0.0',
  }
})

const start = async () => {
  try {
    const port = Number(process.env.PORT ?? 3001)
    const host = process.env.HOST ?? '0.0.0.0'

    await app.listen({ port, host })
    app.log.info(`Server running on http://${host}:${port}`)
  } catch (error) {
    app.log.error(error)
    process.exit(1)
  }
}

await start()