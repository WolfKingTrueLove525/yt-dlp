import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Users, 
  Building2, 
  MapPin, 
  Phone,
  Mail,
  Calendar,
  Edit,
  Eye,
  Trash2,
  UserPlus,
  BarChart3,
  TrendingUp
} from 'lucide-react';
import { mockDepartments, mockEmployees } from '../utils/mockData';
import { Department } from '../types';

export default function Departments() {
  const [departments, setDepartments] = useState<Department[]>(mockDepartments);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const locations = ['all', ...Array.from(new Set(departments.map(dept => dept.location)))];

  const filteredDepartments = departments.filter(dept => {
    const matchesSearch = dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        dept.manager.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'all' || dept.location === selectedLocation;
    
    return matchesSearch && matchesLocation;
  });

  const getEmployeeCount = (departmentId: string) => {
    return mockEmployees.filter(emp => emp.department === departmentId).length;
  };

  const getDepartmentColor = (index: number) => {
    const colors = [
      'text-primary-600 bg-primary-50',
      'text-success-600 bg-success-50',
      'text-warning-600 bg-warning-50',
      'text-secondary-600 bg-secondary-50',
      'text-danger-600 bg-danger-50'
    ];
    return colors[index % colors.length];
  };

  const getDepartmentIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'engineering':
        return <Building2 className="h-5 w-5" />;
      case 'marketing':
        return <TrendingUp className="h-5 w-5" />;
      case 'sales':
        return <BarChart3 className="h-5 w-5" />;
      case 'hr':
        return <Users className="h-5 w-5" />;
      case 'finance':
        return <BarChart3 className="h-5 w-5" />;
      default:
        return <Building2 className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage company departments and organizational structure
          </p>
        </div>
        <button className="btn-primary mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Add Department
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
                placeholder="Search departments or managers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="input"
            >
              {locations.map(location => (
                <option key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Departments grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDepartments.map((dept, index) => {
          const employeeCount = getEmployeeCount(dept.id);
          return (
            <div key={dept.id} className="card overflow-hidden hover:shadow-medium transition-shadow">
              {/* Department header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${getDepartmentColor(index)} mr-3`}>
                      {getDepartmentIcon(dept.name)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{dept.name}</h3>
                      <p className="text-sm text-gray-500">{dept.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    {employeeCount} employees
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {dept.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Building2 className="h-4 w-4 mr-2" />
                    Floor {dept.floor}
                  </div>
                </div>
              </div>

              {/* Manager info */}
              <div className="p-6 border-b border-gray-100">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Department Manager</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                      <Users className="h-4 w-4 text-primary-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{dept.manager}</div>
                      <div className="text-xs text-gray-500">{dept.managerTitle}</div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-1 text-gray-400 hover:text-primary-600">
                      <Mail className="h-4 w-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-primary-600">
                      <Phone className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick stats */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-primary-600">{employeeCount}</div>
                    <div className="text-xs text-gray-500">Team Size</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-lg font-semibold text-success-600">{dept.budget}</div>
                    <div className="text-xs text-gray-500">Budget</div>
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
      {filteredDepartments.length === 0 && (
        <div className="card text-center py-12">
          <div className="text-gray-400 mb-4">
            <Building2 className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">No departments found</h3>
          <p className="text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-primary-600">{departments.length}</div>
          <div className="text-sm text-gray-500">Total Departments</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-success-600">
            {departments.reduce((acc, dept) => acc + getEmployeeCount(dept.id), 0)}
          </div>
          <div className="text-sm text-gray-500">Total Employees</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-warning-600">
            {Math.round(departments.reduce((acc, dept) => acc + getEmployeeCount(dept.id), 0) / departments.length)}
          </div>
          <div className="text-sm text-gray-500">Avg Team Size</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-secondary-600">
            {departments.length}
          </div>
          <div className="text-sm text-gray-500">Locations</div>
        </div>
      </div>

      {/* Department overview table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-medium text-gray-900">Department Overview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Manager
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employees
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Budget
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {departments.map((dept) => {
                const employeeCount = getEmployeeCount(dept.id);
                return (
                  <tr key={dept.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg ${getDepartmentColor(departments.indexOf(dept))} mr-3`}>
                          {getDepartmentIcon(dept.name)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{dept.name}</div>
                          <div className="text-sm text-gray-500">{dept.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{dept.manager}</div>
                      <div className="text-sm text-gray-500">{dept.managerTitle}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{dept.location}</div>
                      <div className="text-sm text-gray-500">Floor {dept.floor}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{employeeCount}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{dept.budget}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-primary-600 hover:text-primary-900">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-warning-600 hover:text-warning-900">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-danger-600 hover:text-danger-900">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}