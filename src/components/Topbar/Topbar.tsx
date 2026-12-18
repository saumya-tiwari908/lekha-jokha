function Topbar() {
  const today = new Date()

  const formattedDate = today.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">

      {/* Left Section */}
      <div className="pl-12 md:pl-0">
        <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
          Lodge Overview
        </h2>

        <p className="mt-1 hidden text-sm text-slate-500 sm:block">
          Welcome back! Here's your lodge summary.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-6">

        {/* Date */}
        <div className="hidden text-sm font-medium text-slate-600 lg:block">
          📅 {formattedDate}
        </div>

        {/* Language */}
        <select className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs outline-none sm:px-3 sm:text-sm">
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>

        {/* Profile */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 sm:h-10 sm:w-10">
          A
        </div>

      </div>

    </header>
  )
}

export default Topbar