import { createProxy, getRouteParam } from '@/lib/api-proxy'


const withFailureCodeId = createProxy(async ({ params }) => {
  const realParams = await params;
  const id = getRouteParam(realParams, 'id');
  return `failure-codes/${id}`;
});

export const PATCH = withFailureCodeId
export const DELETE = withFailureCodeId
