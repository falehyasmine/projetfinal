import { NextRequest } from 'next/server'
// eslint-disable-next-line @typescript-eslint/no-require-imports
const mqtt = require('mqtt') as typeof import('mqtt')

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const MQTT_BROKER = process.env.MQTT_BROKER_URL || 'mqtt://192.168.1.103:1883'

const TOPICS = [
  'andon/Machine_01/sensors',
  'andon/Machine_01/alert',
  'andon/Machine_01/status',
]

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      const send = (event: string, data: unknown) => {
        try {
          controller.enqueue(
            encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
          )
        } catch {
          // client disconnected
        }
      }

      // Send heartbeat immediately so browser knows connection is alive
      send('connected', { broker: MQTT_BROKER, topics: TOPICS, ts: Date.now() })

      const client = mqtt.connect(MQTT_BROKER, {
        clientId: `dashboard_sse_${Math.random().toString(16).slice(2)}`,
        clean: true,
        reconnectPeriod: 3000,
        connectTimeout: 8000,
      })

      client.on('connect', () => {
        send('broker_status', { connected: true, ts: Date.now() })
        client.subscribe(TOPICS, { qos: 0 })
      })

      client.on('error', (err) => {
        send('broker_status', { connected: false, error: err.message, ts: Date.now() })
      })

      client.on('reconnect', () => {
        send('broker_status', { connected: false, reconnecting: true, ts: Date.now() })
      })

      client.on('message', (topic: string, payload: Buffer) => {
        try {
          const data = JSON.parse(payload.toString())
          const topicKey = topic.split('/').pop() // sensors | alert | status
          send(topicKey!, { ...data, _topic: topic, _ts: Date.now() })
        } catch {
          // malformed payload — ignore
        }
      })

      // Heartbeat every 15 s so proxies don't close idle connections
      const heartbeat = setInterval(() => {
        send('heartbeat', { ts: Date.now() })
      }, 15_000)

      // Cleanup when the client disconnects
      req.signal.addEventListener('abort', () => {
        clearInterval(heartbeat)
        client.end(true)
        try { controller.close() } catch { /* already closed */ }
      })
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no', // disable nginx buffering
    },
  })
}