import { leaveRequests } from '../data/mockData'

export const leaveService = {
	list: async () => leaveRequests,
	submit: async (request: unknown) => request,
	updateStatus: async (id: string, status: 'approved' | 'rejected') => {
		const request = leaveRequests.find((item) => item.id === id)
		if (request) request.status = status
		return { id, status }
	},
}
