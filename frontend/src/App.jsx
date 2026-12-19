import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/student/Dashboard';
import Supplies from './pages/student/Supplies';
import Routines from './pages/student/Routines';
import Visitors from './pages/student/Visitors';
import Safety from './pages/student/Safety';
import Contacts from './pages/student/Contacts';
import AdminDashboard from './pages/admin/Dashboard';
import VisitorApprovals from './pages/admin/VisitorApprovals';
import Incidents from './pages/admin/Incidents';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/supplies" element={<Supplies />} />
        <Route path="/student/routines" element={<Routines />} />
        <Route path="/student/visitors" element={<Visitors />} />
        <Route path="/student/safety" element={<Safety />} />
        <Route path="/student/contacts" element={<Contacts />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/visitors" element={<VisitorApprovals />} />
        <Route path="/admin/incidents" element={<Incidents />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;