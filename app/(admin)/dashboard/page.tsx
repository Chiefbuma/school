import React from "react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Welcome back to the admin panel</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {[
          { label: "Total Students", value: "2,543", color: "bg-blue-500" },
          { label: "Revenue (Current)", value: "KES 5.2M", color: "bg-green-500" },
          { label: "Outstanding Fees", value: "KES 1.8M", color: "bg-yellow-500" },
          { label: "Active Staff", value: "145", color: "bg-purple-500" },
        ].map((metric, index) => (
          <div key={index} className="rounded-lg bg-white p-6 shadow">
            <p className="text-gray-500 text-sm">{metric.label}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {metric.value}
            </p>
            <div className={`mt-2 h-1 w-12 rounded ${metric.color}`}></div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-lg font-semibold text-gray-900">
            Enrollment Trends
          </h3>
          <p className="mt-4 h-40 bg-gray-50 flex items-center justify-center text-gray-400">
            [Chart Placeholder]
          </p>
        </div>
        <div className="rounded-lg bg-white p-6 shadow">
          <h3 className="text-lg font-semibold text-gray-900">
            Fee Collection
          </h3>
          <p className="mt-4 h-40 bg-gray-50 flex items-center justify-center text-gray-400">
            [Chart Placeholder]
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg bg-white p-6 shadow">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <div className="mt-4 space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex border-b pb-4 last:border-0">
              <div className="flex-1">
                <p className="font-medium text-gray-900">
                  New student application received
                </p>
                <p className="text-sm text-gray-500">
                  Application from John Doe for Bachelor of Nursing
                </p>
              </div>
              <p className="text-sm text-gray-400">2 hours ago</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
