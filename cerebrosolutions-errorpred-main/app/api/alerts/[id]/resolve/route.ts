import { createProxy, getRouteParam } from '@/lib/api-proxy'

export const PATCH = createProxy(async ({ params }) => {
  const realParams = await params
  const id = getRouteParam(realParams, 'id')
  return `alerts/${id}/resoudre`
})
