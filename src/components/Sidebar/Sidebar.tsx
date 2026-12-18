import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: '📊' },
  { name: 'Bookings', path: '/bookings', icon: '📅' },
  { name: 'Rooms', path: '/rooms', icon: '🛏️' },
  { name: 'Expenses', path: '/expenses', icon: '💸' },
  { name: 'Payments', path: '/payments', icon: '💳' },
  { name: 'Reports', path: '/reports', icon: '📈' },
]

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-slate-900 p-3 text-white shadow-lg md:hidden"
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Background Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 p-5 text-white transition-transform duration-300 md:static md:min-h-screen md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Logo */}
        <div className="mb-10 pl-12 md:pl-0">
          <h1 className="text-2xl font-bold tracking-wide">
            Lekha Jokha
          </h1>

          <p className="mt-1 text-xs text-slate-400">
            Lodge Management System
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">

          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}

        </nav>

        {/* Footer */}
        <div className="border-t border-slate-700 pt-5">
          <p className="text-xs text-slate-400">
            Version 1.0.0
          </p>
        </div>

      </aside>
    </>
  )
}

export default Sidebar