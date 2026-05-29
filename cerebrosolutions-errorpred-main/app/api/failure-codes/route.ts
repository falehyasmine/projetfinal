import { createProxy } from '@/lib/api-proxy'

const failureCodesProxy = createProxy('failure-codes')

export const GET = failureCodesProxy
export const POST = failureCodesProxy
