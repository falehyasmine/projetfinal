import { createProxy, getRouteParam } from '@/lib/api-proxy'

export const PATCH = createProxy(async ({ params }) => {
  const realParams = await params;
  console.log('toggle-active params:', realParams);
  const id = getRouteParam(realParams, 'id');
  return `users/${id}/toggle-active`;
})
