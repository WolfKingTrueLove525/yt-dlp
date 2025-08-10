import { Employee, MeetingRoom, Booking, OfficeSpace, Department, DashboardStats } from '../types';

export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@company.com',
    position: 'Senior Software Engineer',
    department: 'Engineering',
    status: 'active',
    joinDate: '2022-01-15',
    phone: '+1 (555) 123-4567',
    location: 'Floor 3, Building A'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    position: 'Product Manager',
    department: 'Product',
    status: 'active',
    joinDate: '2021-08-20',
    phone: '+1 (555) 234-5678',
    location: 'Floor 2, Building A'
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    position: 'UX Designer',
    department: 'Design',
    status: 'active',
    joinDate: '2022-03-10',
    phone: '+1 (555) 345-6789',
    location: 'Floor 2, Building A'
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    position: 'Marketing Specialist',
    department: 'Marketing',
    status: 'on-leave',
    joinDate: '2021-11-05',
    phone: '+1 (555) 456-7890',
    location: 'Floor 1, Building B'
  },
  {
    id: '5',
    name: 'David Wilson',
    email: 'david.wilson@company.com',
    position: 'Sales Director',
    department: 'Sales',
    status: 'active',
    joinDate: '2020-06-12',
    phone: '+1 (555) 567-8901',
    location: 'Floor 1, Building B'
  }
];

export const mockMeetingRooms: MeetingRoom[] = [
  {
    id: '1',
    name: 'Innovation Lab',
    capacity: 12,
    floor: 3,
    building: 'Building A',
    amenities: ['Projector', 'Whiteboard', 'Video Conference'],
    status: 'available',
    image: '/api/placeholder/400/300'
  },
  {
    id: '2',
    name: 'Boardroom',
    capacity: 20,
    floor: 4,
    building: 'Building A',
    amenities: ['Large Screen', 'Conference Phone', 'Catering Setup'],
    status: 'occupied',
    image: '/api/placeholder/400/300'
  },
  {
    id: '3',
    name: 'Collaboration Space',
    capacity: 8,
    floor: 2,
    building: 'Building A',
    amenities: ['Whiteboard', 'TV Screen', 'Coffee Machine'],
    status: 'available',
    image: '/api/placeholder/400/300'
  },
  {
    id: '4',
    name: 'Quiet Room',
    capacity: 4,
    floor: 1,
    building: 'Building B',
    amenities: ['Soundproofing', 'Comfortable Seating'],
    status: 'available',
    image: '/api/placeholder/400/300'
  }
];

export const mockBookings: Booking[] = [
  {
    id: '1',
    roomId: '2',
    roomName: 'Boardroom',
    employeeId: '1',
    employeeName: 'John Smith',
    startTime: '2024-01-15T10:00:00Z',
    endTime: '2024-01-15T11:30:00Z',
    purpose: 'Quarterly Planning Meeting',
    attendees: ['John Smith', 'Sarah Johnson', 'David Wilson'],
    status: 'confirmed'
  },
  {
    id: '2',
    roomId: '1',
    roomName: 'Innovation Lab',
    employeeId: '3',
    employeeName: 'Michael Chen',
    startTime: '2024-01-15T14:00:00Z',
    endTime: '2024-01-15T15:00:00Z',
    purpose: 'Design Review Session',
    attendees: ['Michael Chen', 'Sarah Johnson'],
    status: 'pending'
  }
];

export const mockOfficeSpaces: OfficeSpace[] = [
  {
    id: '1',
    name: 'Engineering Hub',
    type: 'desk',
    floor: 3,
    building: 'Building A',
    capacity: 25,
    currentOccupancy: 18,
    status: 'available'
  },
  {
    id: '2',
    name: 'Product Suite',
    type: 'office',
    floor: 2,
    building: 'Building A',
    capacity: 8,
    currentOccupancy: 6,
    status: 'available'
  },
  {
    id: '3',
    name: 'Design Studio',
    type: 'meeting-area',
    floor: 2,
    building: 'Building A',
    capacity: 15,
    currentOccupancy: 12,
    status: 'occupied'
  },
  {
    id: '4',
    name: 'Break Room',
    type: 'break-room',
    floor: 1,
    building: 'Building B',
    capacity: 30,
    currentOccupancy: 0,
    status: 'available'
  }
];

export const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Engineering',
    manager: 'John Smith',
    employeeCount: 18,
    location: 'Floor 3, Building A',
    budget: 2500000
  },
  {
    id: '2',
    name: 'Product',
    manager: 'Sarah Johnson',
    employeeCount: 6,
    location: 'Floor 2, Building A',
    budget: 800000
  },
  {
    id: '3',
    name: 'Design',
    manager: 'Michael Chen',
    employeeCount: 12,
    location: 'Floor 2, Building A',
    budget: 600000
  },
  {
    id: '4',
    name: 'Marketing',
    manager: 'Emily Davis',
    employeeCount: 8,
    location: 'Floor 1, Building B',
    budget: 500000
  },
  {
    id: '5',
    name: 'Sales',
    manager: 'David Wilson',
    employeeCount: 15,
    location: 'Floor 1, Building B',
    budget: 1200000
  }
];

export const mockDashboardStats: DashboardStats = {
  totalEmployees: 59,
  activeEmployees: 57,
  totalRooms: 4,
  availableRooms: 3,
  totalBookings: 2,
  todayBookings: 2,
  officeUtilization: 78
};