import React from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Medical College Admin - Dashboard</title>
        <meta name="description" content="Admin dashboard for medical college management" />
      </head>
      <body>
        <div className="flex h-screen bg-gray-100">
          {/* Sidebar */}
          <aside className="w-64 bg-blue-900 text-white">
            <div className="p-6">
              <h1 className="text-2xl font-bold">MedAdmin</h1>
            </div>
            <nav className="space-y-2 px-4">
              <a
                href="/admin/dashboard"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Dashboard
              </a>
              <a
                href="/admin/students"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Students
              </a>
              <a
                href="/admin/staff"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Staff
              </a>
              <a
                href="/admin/finance"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Finance
              </a>
              <a
                href="/admin/academics"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Academics
              </a>
              <a
                href="/admin/examinations"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Examinations
              </a>
              <a
                href="/admin/clinical"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Clinical
              </a>
              <a
                href="/admin/settings"
                className="block rounded px-4 py-2 hover:bg-blue-800"
              >
                Settings
              </a>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <header className="bg-white shadow">
              <div className="flex items-center justify-between px-6 py-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  Administration Portal
                </h2>
                <div className="flex items-center space-x-4">
                  <button className="text-gray-600 hover:text-gray-900">
                    Notifications
                  </button>
                  <button className="text-gray-600 hover:text-gray-900">Profile</button>
                  <button className="text-gray-600 hover:text-gray-900">Logout</button>
                </div>
              </div>
            </header>

            {/* Main content area */}
            <main className="flex-1 overflow-auto p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
