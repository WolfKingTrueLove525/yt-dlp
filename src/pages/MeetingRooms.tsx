import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Users, 
  Building2, 
  MapPin, 
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Video,
  Wifi,
  Coffee
} from 'lucide-react';
import { mockMeetingRooms, mockBookings } from '../utils/mockData';
import { MeetingRoom, Booking } from '../types';

export default function MeetingRooms() {
  const [rooms, setRooms] = useState<MeetingRoom[]>(mockMeetingRooms);
  const [bookings] = useState<Booking[]>(mockBookings);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const buildings = ['all', ...Array.from(new Set(rooms.map(room => room.building)))];
  const statuses = ['all', 'available', 'occupied', 'maintenance'];

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBuilding = selectedBuilding === 'all' || room.building === selectedBuilding;
    const matchesStatus = selectedStatus === 'all' || room.status === selectedStatus;
    
    return matchesSearch && matchesBuilding && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'text-success-600 bg-success-50';
      case 'occupied':
        return 'text-warning-600 bg-warning-50';
      case 'maintenance':
        return 'text-danger-600 bg-danger-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="h-4 w-4" />;
      case 'occupied':
        return <Clock className="h-4 w-4" />;
      case 'maintenance':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <XCircle className="h-4 w-4" />;
    }
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'projector':
        return <Video className="h-4 w-4" />;
      case 'wifi':
        return <Wifi className="h-4 w-4" />;
      case 'coffee machine':
        return <Coffee className="h-4 w-4" />;
      default:
        return <Building2 className="h-4 w-4" />;
    }
  };

  const getRoomBookings = (roomId: string) => {
    return bookings.filter(booking => booking.roomId === roomId);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Meeting Rooms</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and monitor your company's meeting room availability
          </p>
        </div>
        <button className="btn-primary mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Add Room
        </button>
      </div>

      {/* Filters and search */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedBuilding}
              onChange={(e) => setSelectedBuilding(e.target.value)}
              className="input"
            >
              {buildings.map(building => (
                <option key={building} value={building}>
                  {building === 'all' ? 'All Buildings' : building}
                </option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="input"
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Rooms grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredRooms.map((room) => {
          const roomBookings = getRoomBookings(room.id);
          return (
            <div key={room.id} className="card overflow-hidden hover:shadow-medium transition-shadow">
              {/* Room image placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <Building2 className="h-16 w-16 text-primary-600" />
              </div>
              
              {/* Room info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{room.name}</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(room.status)}`}>
                    {getStatusIcon(room.status)}
                    <span className="ml-1">{room.status.charAt(0).toUpperCase() + room.status.slice(1)}</span>
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {room.building}, Floor {room.floor}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    Capacity: {room.capacity} people
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.map((amenity, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700"
                        title={amenity}
                      >
                        {getAmenityIcon(amenity)}
                        <span className="ml-1">{amenity}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent bookings */}
                {roomBookings.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Bookings</h4>
                    <div className="space-y-1">
                      {roomBookings.slice(0, 2).map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">{booking.purpose}</span>
                          <span className="text-gray-500">
                            {new Date(booking.startTime).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="btn-primary flex-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Now
                  </button>
                  <button className="btn-secondary">
                    <Building2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredRooms.length === 0 && (
        <div className="card text-center py-12">
          <div className="text-gray-400 mb-4">
            <Building2 className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">No meeting rooms found</h3>
          <p className="text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary-600">{rooms.length}</div>
          <div className="text-sm text-gray-500">Total Rooms</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-success-600">
            {rooms.filter(room => room.status === 'available').length}
          </div>
          <div className="text-sm text-gray-500">Available</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-warning-600">
            {rooms.filter(room => room.status === 'occupied').length}
          </div>
          <div className="text-sm text-gray-500">Occupied</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-danger-600">
            {rooms.filter(room => room.status === 'maintenance').length}
          </div>
          <div className="text-sm text-gray-500">Maintenance</div>
        </div>
      </div>
    </div>
  );
}