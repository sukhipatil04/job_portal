import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Register from './pages/Register';
import Login from './pages/Login';
import Jobs from './pages/Jobs';
import SeekerDashboard from './pages/SeekerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import JobDetail from './pages/JobDetail';
import EmployerProfile from './pages/EmployerProfile';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Jobs />} />
          <Route path='/jobs' element={<Jobs />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/jobs/:id' element={<JobDetail />} />

          <Route path='/dashboard/seeker' element={
              <ProtectedRoute roles={['seeker']}><SeekerDashboard /></ProtectedRoute>
           } />
         <Route path='/dashboard/admin' element={
            <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
          } />
         <Route path='/dashboard/employer' element={
              <ProtectedRoute roles={['employer']}><EmployerDashboard /></ProtectedRoute>
          } />
          <Route path='/profile/employer' element={
                <ProtectedRoute roles={['employer']}><EmployerProfile /></ProtectedRoute>
           } />

      

         
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;