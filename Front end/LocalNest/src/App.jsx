import { BrowserRouter, Navigate, Route, Routes } from './lib/router';
import { AppProvider } from './context/AppContext';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Helpers } from './pages/Helpers';
import { HelperDetails } from './pages/HelperDetails';
import { Emergency } from './pages/Emergency';
import { News } from './pages/News';
import { MyBookings } from './pages/MyBookings';
import { HelperDashboard } from './pages/HelperDashboard';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/helpers" element={<Helpers />} />
            <Route path="/helpers/:id" element={<HelperDetails />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/news" element={<News />} />
            <Route path="/bookings" element={<MyBookings />} />
            <Route path="/dashboard" element={<HelperDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
