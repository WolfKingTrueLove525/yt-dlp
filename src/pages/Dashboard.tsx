import { 
  Users, 
  Building2, 
  Calendar, 
  MapPin, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  Briefcase
} from 'lucide-react';
import { mockDashboardStats, mockEmployees, mockBookings, mockMeetingRooms } from '../utils/mockData';

export default function Dashboard() {
  const stats = mockDashboardStats;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-success-600 bg-success-50';
      case 'on-leave':
        return 'text-warning-600 bg-warning-50';
      case 'inactive':
        return 'text-danger-600 bg-danger-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4" />;
      case 'on-leave':
        return <Clock className="h-4 w-4" />;
      case 'inactive':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Overview of your company office operations
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100">
                <Users className="h-5 w-5 text-primary-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Employees</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalEmployees}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-sm">
              <span className="text-success-600 font-medium">{stats.activeEmployees} active</span>
              <span className="text-gray-400 mx-1">•</span>
              <span className="text-gray-500">{stats.totalEmployees - stats.activeEmployees} inactive</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-100">
                <Building2 className="h-5 w-5 text-success-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Meeting Rooms</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalRooms}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-sm">
              <span className="text-success-600 font-medium">{stats.availableRooms} available</span>
              <span className="text-gray-400 mx-1">•</span>
              <span className="text-gray-500">{stats.totalRooms - stats.availableRooms} occupied</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning-100">
                <Calendar className="h-5 w-5 text-warning-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Today's Bookings</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.todayBookings}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-sm">
              <span className="text-gray-500">Total: {stats.totalBookings}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-100">
                <TrendingUp className="h-5 w-5 text-secondary-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Office Utilization</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.officeUtilization}%</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full" 
                style={{ width: `${stats.officeUtilization}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity and quick actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent employees */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Employees</h3>
          <div className="space-y-3">
            {mockEmployees.slice(0, 5).map((employee) => (
              <div key={employee.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary-600">
                      {employee.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{employee.name}</p>
                    <p className="text-sm text-gray-500">{employee.position}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                  {getStatusIcon(employee.status)}
                  <span className="ml-1">{employee.status}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent bookings */}
        <div className="card p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Bookings</h3>
          <div className="space-y-3">
            {mockBookings.slice(0, 5).map((booking) => (
              <div key={booking.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-success-100 flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-success-600" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{booking.roomName}</p>
                    <p className="text-sm text-gray-500">{booking.purpose}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  booking.status === 'confirmed' ? 'text-success-600 bg-success-50' :
                  booking.status === 'pending' ? 'text-warning-600 bg-warning-50' :
                  'text-danger-600 bg-danger-50'
                }`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-primary-300 transition-colors">
            <Users className="h-5 w-5 mr-2 text-primary-600" />
            Add Employee
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-primary-300 transition-colors">
            <Building2 className="h-5 w-5 mr-2 text-primary-600" />
            Book Room
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-primary-300 transition-colors">
            <MapPin className="h-5 w-5 mr-2 text-primary-600" />
            Manage Spaces
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-primary-300 transition-colors">
            <Briefcase className="h-5 w-5 mr-2 text-primary-600" />
            View Reports
          </button>
        </div>
      </div>
    </div>
  );
}