import { payrollRecords } from '../data/mockData'
export const payrollService = { list: async () => payrollRecords, getForEmployee: async (id: string) => payrollRecords.find((record) => record.employeeId === id) }
