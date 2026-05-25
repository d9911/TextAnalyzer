import Fastify from 'fastify'

const app = Fastify()

app.get('/health', async () => {
  return { status: 'ok' }
})

const start = async () => {
  try {
    await app.listen({ port: 3001 })
    console.log('Server running on http://localhost:3001')
  } catch (err) {
    process.exit(1)
  }
}

start()