export default function FinancePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Finance Management</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          { label: "Total Revenue", value: "KES 5.2M", color: "bg-green-500" },
          { label: "Outstanding Fees", value: "KES 1.8M", color: "bg-yellow-500" },
          { label: "Paid Invoices", value: "2,543", color: "bg-blue-500" },
        ].map((item, index) => (
          <div key={index} className="rounded-lg bg-white p-6 shadow">
            <p className="text-gray-500 text-sm">{item.label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{item.value}</p>
            <div className={`mt-2 h-1 w-12 rounded ${item.color}`}></div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="rounded-lg bg-white shadow">
        <div className="border-b">
          <div className="flex space-x-8 px-6">
            <button className="border-b-2 border-blue-600 px-1 py-4 font-medium text-blue-600">
              Invoices
            </button>
            <button className="px-1 py-4 font-medium text-gray-600 hover:text-gray-900">
              Payments
            </button>
            <button className="px-1 py-4 font-medium text-gray-600 hover:text-gray-900">
              Reports
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Invoices</h3>
            <button className="text-blue-600 hover:text-blue-800">
              Generate Invoice →
            </button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-2 text-left font-semibold">Invoice No.</th>
                <th className="px-4 py-2 text-left font-semibold">Student</th>
                <th className="px-4 py-2 text-left font-semibold">Amount</th>
                <th className="px-4 py-2 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((item) => (
                <tr key={item} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">INV-202401{String(item).padStart(4, "0")}</td>
                  <td className="px-4 py-2">Student Name</td>
                  <td className="px-4 py-2">KES 98,000</td>
                  <td className="px-4 py-2">
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
                      Paid
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
