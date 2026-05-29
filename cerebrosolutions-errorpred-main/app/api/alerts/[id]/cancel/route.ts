import { createProxy, getRouteParam } from '@/lib/api-proxy'

export const PATCH = createProxy(({ params }) => {
  const id = getRouteParam(params, 'id')
  return `alerts/${id}/annuler`
})
