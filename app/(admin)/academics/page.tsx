export default function AcademicsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Academic Management</h1>

      {/* Tabs */}
      <div className="rounded-lg bg-white shadow">
        <div className="border-b">
          <div className="flex space-x-8 px-6">
            <button className="border-b-2 border-blue-600 px-1 py-4 font-medium text-blue-600">
              Programmes
            </button>
            <button className="px-1 py-4 font-medium text-gray-600 hover:text-gray-900">
              Courses
            </button>
            <button className="px-1 py-4 font-medium text-gray-600 hover:text-gray-900">
              Timetables
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Programmes</h3>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              Add Programme
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { name: "Bachelor of Nursing", dept: "Clinical Sciences", level: "Level 4" },
              { name: "Diploma in Pharmacy", dept: "Pharmaceutical Sciences", level: "Level 3" },
              { name: "Certificate in Emergency Care", dept: "Acute Care", level: "Level 2" },
            ].map((prog, index) => (
              <div key={index} className="rounded border border-gray-200 p-4 hover:shadow">
                <h4 className="font-semibold text-gray-900">{prog.name}</h4>
                <p className="mt-1 text-sm text-gray-600">{prog.dept}</p>
                <p className="mt-1 text-sm text-gray-500">{prog.level}</p>
                <button className="mt-4 text-blue-600 hover:text-blue-800">Edit →</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
