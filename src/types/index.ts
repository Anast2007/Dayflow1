export type Role = 'employee' | 'admin'
export type Status = 'present' | 'absent' | 'half-day' | 'leave' | 'pending' | 'approved' | 'rejected' | 'processed'

export interface Employee {
  id: string
  name: string
  initials: string
  email: string
  phone: string
  department: string
  title: string
  role: Role
  joined: string
  location: string
  attendance: Status
  leave: Status
  payroll: Status
  salary: number
}
export interface AttendanceRecord { date: string; checkIn: string; checkOut: string; hours: string; status: Status }
export interface LeaveRequest { id: string; employeeId: string; employee: string; initials: string; type: 'Paid' | 'Sick' | 'Unpaid'; range: string; days: number; remarks: string; requested: string; status: 'pending' | 'approved' | 'rejected' }
export interface PayrollRecord { employeeId: string; employee: string; initials: string; period: string; salary: number; earnings: number; deductions: number; net: number; status: 'processed' | 'pending' }
export interface Notification { id: string; title: string; detail: string; time: string; type: 'success' | 'warning' | 'info' }
