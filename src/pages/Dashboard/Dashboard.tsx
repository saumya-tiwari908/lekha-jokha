import { useNavigate } from 'react-router-dom'

const summaryCards = [
  {
    title: "Today's Income",
    amount: '₹ —',
    description: 'Total collections today',
    icon: '💰',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: "Today's Expenses",
    amount: '₹ —',
    description: 'Total expenses today',
    icon: '💸',
    color: 'bg-red-100 text-red-700',
  },
  {
    title: 'Net Balance',
    amount: '₹ —',
    description: 'Income minus expenses',
    icon: '📊',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    title: 'Cash in Hand',
    amount: '₹ —',
    description: 'Physical cash available',
    icon: '💵',
    color: 'bg-amber-100 text-amber-700',
  },
]

const roomStats = [
  {
    title: 'Total Rooms',
    count: '—',
    icon: '🏨',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    title: 'Occupied Rooms',
    count: '—',
    icon: '🛏️',
    color: 'bg-red-100 text-red-700',
  },
  {
    title: 'Available Rooms',
    count: '—',
    icon: '🔑',
    color: 'bg-emerald-100 text-emerald-700',
  },
]

const quickActions = [
  {
    title: 'New Booking',
    description: 'Register a new guest',
    icon: '📅',
    path: '/bookings',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: 'Add Expense',
    description: 'Record lodge expenses',
    icon: '💸',
    path: '/expenses',
    color: 'bg-red-100 text-red-700',
  },
  {
    title: 'Record Payment',
    description: 'Add a payment entry',
    icon: '💳',
    path: '/payments',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    title: 'Manage Rooms',
    description: 'View room details',
    icon: '🏨',
    path: '/rooms',
    color: 'bg-amber-100 text-amber-700',
  },
]

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Here's what's happening at your lodge.
        </p>
      </div>

      {/* Financial Overview */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-800">
          Financial Overview
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {summaryCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">

                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${card.color}`}>
                  {card.icon}
                </div>

              </div>

              <h3 className="mt-5 text-2xl font-bold text-slate-800">
                {card.amount}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {card.description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Quick Actions */}
      <section>

        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Frequently used lodge operations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {quickActions.map((action) => (
            <button
              key={action.title}
              onClick={() => navigate(action.path)}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >

              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl ${action.color}`}>
                {action.icon}
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  {action.title}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  {action.description}
                </p>
              </div>

            </button>
          ))}

        </div>
      </section>

      {/* Room Occupancy */}
      <section>

        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800">
            Room Occupancy Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current room availability in your lodge.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

          {roomStats.map((room) => (
            <div
              key={room.title}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >

              <div>
                <p className="text-sm font-medium text-slate-500">
                  {room.title}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-slate-800">
                  {room.count}
                </h3>
              </div>

              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${room.color}`}>
                {room.icon}
              </div>

            </div>
          ))}

        </div>

        {/* Occupancy Progress */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-3 flex items-center justify-between">

            <h3 className="text-sm font-semibold text-slate-700">
              Room Occupancy Rate
            </h3>

            <span className="text-sm font-bold text-slate-500">
              —%
            </span>

          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-0 rounded-full bg-emerald-500" />
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Occupancy statistics will appear after room data is added.
          </p>

        </div>

      </section>

      {/* Recent Transactions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Recent Transactions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest income and expenses
            </p>
          </div>

          <button className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200">
            View All
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead>
              <tr className="border-b border-slate-100 text-sm text-slate-400">

                <th className="pb-4 font-medium">Transaction</th>
                <th className="pb-4 font-medium">Category</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Type</th>
                <th className="pb-4 text-right font-medium">Amount</th>

              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan={5} className="py-12 text-center">

                  <div className="text-3xl">
                    📋
                  </div>

                  <p className="mt-3 text-sm font-medium text-slate-600">
                    No transactions yet
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Your recent transactions will appear here.
                  </p>

                </td>
              </tr>
            </tbody>

          </table>

        </div>

      </section>

    </div>
  )
}

export default Dashboard