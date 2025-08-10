import { useState } from 'react';
import { 
  Plus, 
  Search, 
  MapPin, 
  Users, 
  Building2, 
  CheckCircle,
  XCircle,
  Clock,
  Edit,
  Eye,
  BarChart3
} from 'lucide-react';
import { mockOfficeSpaces, mockEmployees } from '../utils/mockData';
import { OfficeSpace } from '../types';

export default function OfficeSpaces() {
  const [spaces, setSpaces] = useState<OfficeSpace[]>(mockOfficeSpaces);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedBuilding, setSelectedBuilding] = useState('all');

  const types = ['all', 'desk', 'office', 'meeting-area', 'break-room'];
  const buildings = ['all', ...Array.from(new Set(spaces.map(space => space.building)))];

  const filteredSpaces = spaces.filter(space => {
    const matchesSearch = space.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || space.type === selectedType;
    const matchesBuilding = selectedBuilding === 'all' || space.building === selectedBuilding;
    
    return matchesSearch && matchesType && matchesBuilding;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'desk':
        return 'text-primary-600 bg-primary-50';
      case 'office':
        return 'text-success-600 bg-success-50';
      case 'meeting-area':
        return 'text-warning-600 bg-warning-50';
      case 'break-room':
        return 'text-secondary-600 bg-secondary-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'desk':
        return <Users className="h-4 w-4" />;
      case 'office':
        return <Building2 className="h-4 w-4" />;
      case 'meeting-area':
        return <MapPin className="h-4 w-4" />;
      case 'break-room':
        return <Users className="h-4 w-4" />;
      default:
        return <MapPin className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'text-success-600 bg-success-50';
      case 'occupied':
        return 'text-warning-600 bg-warning-50';
      case 'reserved':
        return 'text-primary-600 bg-primary-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="h-4 w-4" />;
      case 'occupied':
        return <Users className="h-4 w-4" />;
      case 'reserved':
        return <Clock className="h-4 w-4" />;
      default:
        return <XCircle className="h-4 w-4" />;
    }
  };

  const getUtilizationPercentage = (space: OfficeSpace) => {
    return Math.round((space.currentOccupancy / space.capacity) * 100);
  };

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 80) return 'text-danger-600';
    if (percentage >= 60) return 'text-warning-600';
    return 'text-success-600';
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Office Spaces</h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor and manage office space utilization and availability
          </p>
        </div>
        <button className="btn-primary mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Add Space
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
                placeholder="Search spaces..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="input"
            >
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
                </option>
              ))}
            </select>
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
          </div>
        </div>
      </div>

      {/* Spaces grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredSpaces.map((space) => {
          const utilization = getUtilizationPercentage(space);
          return (
            <div key={space.id} className="card overflow-hidden hover:shadow-medium transition-shadow">
              {/* Space header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{space.name}</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(space.type)}`}>
                    {getTypeIcon(space.type)}
                    <span className="ml-1">{space.type.charAt(0).toUpperCase() + space.type.slice(1).replace('-', ' ')}</span>
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <Building2 className="h-4 w-4 mr-2" />
                    {space.building}, Floor {space.floor}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(space.status)}`}>
                      {getStatusIcon(space.status)}
                      <span className="ml-1">{space.status.charAt(0).toUpperCase() + space.status.slice(1)}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Utilization info */}
              <div className="p-6">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Utilization</span>
                    <span className={`text-sm font-semibold ${getUtilizationColor(utilization)}`}>
                      {utilization}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        utilization >= 80 ? 'bg-danger-600' :
                        utilization >= 60 ? 'bg-warning-600' :
                        'bg-success-600'
                      }`}
                      style={{ width: `${utilization}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{space.currentOccupancy} occupied</span>
                    <span>{space.capacity} total</span>
                  </div>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-primary-600">{space.capacity}</div>
                    <div className="text-xs text-gray-500">Capacity</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-success-600">
                      {space.capacity - space.currentOccupancy}
                    </div>
                    <div className="text-xs text-gray-500">Available</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="btn-primary flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </button>
                  <button className="btn-secondary">
                    <Edit className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredSpaces.length === 0 && (
        <div className="card text-center py-12">
          <div className="text-gray-400 mb-4">
            <MapPin className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">No office spaces found</h3>
          <p className="text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary-600">{spaces.length}</div>
          <div className="text-sm text-gray-500">Total Spaces</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-success-600">
            {spaces.filter(space => space.status === 'available').length}
          </div>
          <div className="text-sm text-gray-500">Available</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-warning-600">
            {spaces.filter(space => space.status === 'occupied').length}
          </div>
          <div className="text-sm text-gray-500">Occupied</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary-600">
            {Math.round(spaces.reduce((acc, space) => acc + getUtilizationPercentage(space), 0) / spaces.length)}%
          </div>
          <div className="text-sm text-gray-500">Avg Utilization</div>
        </div>
      </div>

      {/* Utilization overview */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Space Utilization Overview</h3>
        <div className="space-y-4">
          {spaces.map((space) => {
            const utilization = getUtilizationPercentage(space);
            return (
              <div key={space.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-primary-100 mr-3" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{space.name}</div>
                    <div className="text-xs text-gray-500">{space.building}, Floor {space.floor}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {space.currentOccupancy}/{space.capacity}
                    </div>
                    <div className="text-xs text-gray-500">people</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-semibold ${getUtilizationColor(utilization)}`}>
                      {utilization}%
                    </div>
                    <div className="text-xs text-gray-500">utilization</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}