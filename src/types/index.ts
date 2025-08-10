export interface Employee {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'on-leave';
  joinDate: string;
  phone?: string;
  location?: string;
}

export interface MeetingRoom {
  id: string;
  name: string;
  capacity: number;
  floor: number;
  building: string;
  amenities: string[];
  status: 'available' | 'occupied' | 'maintenance';
  image?: string;
}

export interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  employeeId: string;
  employeeName: string;
  startTime: string;
  endTime: string;
  purpose: string;
  attendees: string[];
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface OfficeSpace {
  id: string;
  name: string;
  type: 'desk' | 'office' | 'meeting-area' | 'break-room';
  floor: number;
  building: string;
  capacity: number;
  currentOccupancy: number;
  status: 'available' | 'occupied' | 'reserved';
}

export interface Department {
  id: string;
  name: string;
  manager: string;
  employeeCount: number;
  location: string;
  budget: number;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  totalRooms: number;
  availableRooms: number;
  totalBookings: number;
  todayBookings: number;
  officeUtilization: number;
}