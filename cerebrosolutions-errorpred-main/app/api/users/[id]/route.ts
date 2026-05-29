import { createProxy, getRouteParam } from '@/lib/api-proxy'


const withUserId = createProxy(async ({ params }) => {
  const realParams = await params;
  const id = getRouteParam(realParams, 'id');
  return `users/${id}`;
});

export const GET = withUserId
export const PATCH = withUserId
export const DELETE = withUserId
