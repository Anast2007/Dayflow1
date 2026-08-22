import type { AttendanceRecord, Employee, LeaveRequest, Notification, PayrollRecord } from '../types'

export const employees: Employee[] = [
  { id: 'DF-1042', name: 'Alex Morgan', initials: 'AM', email: 'alex.morgan@dayflow.co', phone: '+1 (415) 555-0184', department: 'Product Design', title: 'Senior Product Designer', role: 'employee', joined: 'Mar 12, 2022', location: 'San Francisco, CA', attendance: 'present', leave: 'approved', payroll: 'processed', salary: 9200 },
  { id: 'DF-1038', name: 'Maya Patel', initials: 'MP', email: 'maya.patel@dayflow.co', phone: '+1 (415) 555-0132', department: 'Engineering', title: 'Frontend Engineer', role: 'employee', joined: 'Jun 04, 2023', location: 'Austin, TX', attendance: 'present', leave: 'pending', payroll: 'processed', salary: 8800 },
  { id: 'DF-1026', name: 'Jordan Lee', initials: 'JL', email: 'jordan.lee@dayflow.co', phone: '+1 (415) 555-0177', department: 'Marketing', title: 'Growth Manager', role: 'employee', joined: 'Jan 18, 2021', location: 'New York, NY', attendance: 'leave', leave: 'approved', payroll: 'processed', salary: 7600 },
  { id: 'DF-1019', name: 'Sofia Ramirez', initials: 'SR', email: 'sofia.ramirez@dayflow.co', phone: '+1 (415) 555-0198', department: 'People Ops', title: 'People Operations Lead', role: 'admin', joined: 'Sep 22, 2020', location: 'San Francisco, CA', attendance: 'present', leave: 'approved', payroll: 'processed', salary: 10200 },
  { id: 'DF-1007', name: 'Noah Williams', initials: 'NW', email: 'noah.williams@dayflow.co', phone: '+1 (415) 555-0114', department: 'Engineering', title: 'Backend Engineer', role: 'employee', joined: 'Nov 09, 2022', location: 'Denver, CO', attendance: 'half-day', leave: 'rejected', payroll: 'pending', salary: 8400 },
  { id: 'DF-0998', name: 'Emma Chen', initials: 'EC', email: 'emma.chen@dayflow.co', phone: '+1 (415) 555-0160', department: 'Finance', title: 'Financial Analyst', role: 'employee', joined: 'Aug 15, 2021', location: 'Chicago, IL', attendance: 'absent', leave: 'pending', payroll: 'processed', salary: 7900 },
]

export const attendanceRecords: AttendanceRecord[] = [
  { date: 'Mon, Jun 24', checkIn: '08:56 AM', checkOut: '05:42 PM', hours: '8h 46m', status: 'present' },
  { date: 'Fri, Jun 21', checkIn: '09:08 AM', checkOut: '05:36 PM', hours: '8h 28m', status: 'present' },
  { date: 'Thu, Jun 20', checkIn: '09:02 AM', checkOut: '01:14 PM', hours: '4h 12m', status: 'half-day' },
  { date: 'Wed, Jun 19', checkIn: '—', checkOut: '—', hours: '—', status: 'leave' },
  { date: 'Tue, Jun 18', checkIn: '08:51 AM', checkOut: '05:48 PM', hours: '8h 57m', status: 'present' },
]

export const leaveRequests: LeaveRequest[] = [
  { id: 'LV-2048', employeeId: 'DF-1038', employee: 'Maya Patel', initials: 'MP', type: 'Paid', range: 'Jul 08 – Jul 10, 2024', days: 3, remarks: 'Family vacation', requested: 'Jun 24, 2024', status: 'pending' },
  { id: 'LV-2047', employeeId: 'DF-1007', employee: 'Noah Williams', initials: 'NW', type: 'Sick', range: 'Jun 28, 2024', days: 1, remarks: 'Medical appointment', requested: 'Jun 24, 2024', status: 'pending' },
  { id: 'LV-2042', employeeId: 'DF-1026', employee: 'Jordan Lee', initials: 'JL', type: 'Paid', range: 'Jun 19, 2024', days: 1, remarks: 'Personal day', requested: 'Jun 17, 2024', status: 'approved' },
  { id: 'LV-2039', employeeId: 'DF-1042', employee: 'Alex Morgan', initials: 'AM', type: 'Paid', range: 'Jul 22 – Jul 26, 2024', days: 5, remarks: 'Summer break', requested: 'Jun 14, 2024', status: 'approved' },
]

export const payrollRecords: PayrollRecord[] = employees.map((employee) => ({ employeeId: employee.id, employee: employee.name, initials: employee.initials, period: 'June 2024', salary: employee.salary, earnings: employee.salary, deductions: Math.round(employee.salary * .12), net: Math.round(employee.salary * .88), status: employee.payroll === 'pending' ? 'pending' : 'processed' }))

export const notifications: Notification[] = [
  { id: 'n1', title: 'Leave request approved', detail: 'Your request for Jul 22 – Jul 26 is approved.', time: '2 hours ago', type: 'success' },
  { id: 'n2', title: 'Payroll is ready', detail: 'Your June salary slip is available to view.', time: 'Yesterday', type: 'info' },
  { id: 'n3', title: 'Attendance reminder', detail: 'Remember to check out before leaving today.', time: 'Monday', type: 'warning' },
]

export const analytics = { attendance: [82, 88, 85, 91, 87, 94, 90], leave: [12, 18, 14, 21, 16, 10, 15], departments: [{ name: 'Engineering', value: 42, color: '#195c52' }, { name: 'Product', value: 24, color: '#d9a441' }, { name: 'Operations', value: 18, color: '#4e8b83' }, { name: 'Other', value: 16, color: '#d9e5e1' }] }
