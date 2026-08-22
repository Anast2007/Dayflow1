import { attendanceRecords } from '../data/mockData'
export const attendanceService = { list: async () => attendanceRecords, checkIn: async () => ({ status: 'present' as const, time: '09:04 AM' }), checkOut: async () => ({ status: 'processed' as const, time: '05:42 PM' }) }
