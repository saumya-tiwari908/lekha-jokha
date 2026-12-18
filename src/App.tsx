import { Routes, Route, Navigate } from 'react-router-dom'

import Dashboard from './pages/Dashboard/Dashboard'
import Bookings from './pages/Bookings/Bookings'
import Rooms from './pages/Rooms/Rooms'
import Expenses from './pages/Expenses/Expenses'
import Payments from './pages/Payments/Payments'
import Reports from './pages/Reports/Reports'

import Sidebar from './components/Sidebar/Sidebar'
import Topbar from './components/Topbar/Topbar'

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <main className="min-w-0 flex-1">

        <Topbar />

        <div className="p-4 sm:p-6 lg:p-8">

          <Routes>

            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/bookings" element={<Bookings />} />

            <Route path="/rooms" element={<Rooms />} />

            <Route path="/expenses" element={<Expenses />} />

            <Route path="/payments" element={<Payments />} />

            <Route path="/reports" element={<Reports />} />

          </Routes>

        </div>

      </main>

    </div>
  )
}

export default App