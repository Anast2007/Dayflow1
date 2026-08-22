import { employees } from '../data/mockData'
export const employeeService = { list: async () => employees, get: async (id: string) => employees.find((employee) => employee.id === id) }
