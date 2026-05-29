import { createProxy } from '@/lib/api-proxy'

const usersProxy = createProxy('users')

export const GET = usersProxy
export const POST = usersProxy
