import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import MeetingRooms from './pages/MeetingRooms';
import Bookings from './pages/Bookings';
import OfficeSpaces from './pages/OfficeSpaces';
import Departments from './pages/Departments';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/meeting-rooms" element={<MeetingRooms />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/office-spaces" element={<OfficeSpaces />} />
        <Route path="/departments" element={<Departments />} />
      </Routes>
    </Layout>
  );
}

export default App;