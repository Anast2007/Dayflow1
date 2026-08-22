import { leaveRequests } from '../data/mockData'
export const leaveService = { list: async () => leaveRequests, submit: async (request: unknown) => request, updateStatus: async (id: string, status: string) => ({ id, status }) }
