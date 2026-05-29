import { createProxy, getRouteParam } from '@/lib/api-proxy'


const withAlertId = createProxy(async ({ params }) => {
  const realParams = await params;
  const id = getRouteParam(realParams, 'id');
  return `alerts/${id}`;
});

export const GET = withAlertId
export const PATCH = withAlertId

// POST pour créer une escalade
export const POST = createProxy(async ({ params }) => {
  const realParams = await params;
  const id = getRouteParam(realParams, 'id');
  return `alerts/${id}/escalade`;
})
