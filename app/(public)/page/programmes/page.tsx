import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function ProgrammesPage() {
  const programmes = [
    {
      id: 1,
      code: "CERT-001",
      name: "Certificate in Emergency Medical Care",
      department: "Emergency & Acute Care",
      duration: "12 months",
      level: "Diploma",
      slots: 40,
      description: "Comprehensive training in emergency medical response, trauma care, and acute patient management.",
      curriculum: [
        "Emergency Medical Response",
        "Trauma Care & Management",
        "Resuscitation Skills",
        "Clinical Internship",
      ],
    },
    {
      id: 2,
      code: "DIP-001",
      name: "Diploma in Nursing",
      department: "Nursing & Clinical Care",
      duration: "24 months",
      level: "Diploma",
      slots: 60,
      description: "Advanced nursing training with emphasis on clinical skills, patient care, and healthcare management.",
      curriculum: [
        "Nursing Theory & Practice",
        "Pharmacology",
        "Patient Assessment",
        "Clinical Rotations",
        "Healthcare Management",
      ],
    },
    {
      id: 3,
      code: "DIP-002",
      name: "Diploma in Pharmacy",
      department: "Pharmaceutical Sciences",
      duration: "24 months",
      level: "Diploma",
      slots: 35,
      description: "Comprehensive pharmacy education covering drug therapy, pharmaceutical sciences, and hospital pharmacy.",
      curriculum: [
        "Pharmaceutical Sciences",
        "Pharmacology",
        "Hospital Pharmacy",
        "Clinical Practice",
      ],
    },
    {
      id: 4,
      code: "DEG-001",
      name: "Bachelor of Science in Nursing",
      department: "Nursing & Clinical Care",
      duration: "36 months",
      level: "Degree",
      slots: 50,
      description: "Advanced degree programme in nursing with research, leadership, and specialized clinical training.",
      curriculum: [
        "Advanced Nursing Theory",
        "Research Methodology",
        "Healthcare Leadership",
        "Specialized Clinical Rotations",
        "Thesis/Capstone Project",
      ],
    },
    {
      id: 5,
      code: "DEG-002",
      name: "Bachelor of Science in Medical Laboratory Science",
      department: "Laboratory & Diagnostic Services",
      duration: "36 months",
      level: "Degree",
      slots: 45,
      description: "In-depth training in laboratory diagnostics, pathology, and medical testing technologies.",
      curriculum: [
        "Clinical Pathology",
        "Laboratory Management",
        "Diagnostic Techniques",
        "Research & Innovation",
      ],
    },
    {
      id: 6,
      code: "ADV-001",
      name: "Advanced School of Clinical Nursing",
      department: "Nursing & Clinical Care",
      duration: "12 months",
      level: "Advanced Diploma",
      slots: 30,
      description: "Specialized advanced nursing programme for experienced nurses pursuing postgraduate qualifications.",
      curriculum: [
        "Advanced Patient Care",
        "Clinical Teaching",
        "Quality Assurance",
        "Research",
      ],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Programmes</h1>
          <p className="text-xl text-blue-100">Explore our comprehensive range of medical training programmes</p>
          <div className="mt-4 flex items-center gap-2">
            <Link href="/" className="text-blue-200 hover:text-white">Home</Link>
            <ChevronRight size={20} className="text-blue-200" />
            <span>Programmes</span>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 flex-wrap">
            <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
              All Programmes
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-100 transition">
              Certificate
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-100 transition">
              Diploma
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-100 transition">
              Degree
            </button>
          </div>
        </div>
      </section>

      {/* Programmes Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programmes.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                  <p className="text-sm opacity-90 mb-2">{prog.code}</p>
                  <h3 className="text-xl font-bold">{prog.name}</h3>
                  <p className="text-sm opacity-85 mt-2">{prog.department}</p>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-4 line-clamp-2">{prog.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b">
                    <div>
                      <p className="text-2xl font-bold text-blue-600">{prog.duration}</p>
                      <p className="text-xs text-gray-500">Duration</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600">{prog.slots}</p>
                      <p className="text-xs text-gray-500">Intake</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-blue-600">{prog.level}</p>
                      <p className="text-xs text-gray-500">Level</p>
                    </div>
                  </div>

                  {/* Curriculum Preview */}
                  <div className="mb-6">
                    <p className="font-semibold text-gray-900 mb-2">Key Courses:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {prog.curriculum.slice(0, 3).map((course, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Programme FAQs</h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "What are the admission requirements?",
                a: "Requirements vary by programme level. Generally, you need KCSE with minimum grades in biology and chemistry for certificate programmes, while diploma and degree programmes may require advanced qualifications.",
              },
              {
                q: "What is the total cost of each programme?",
                a: "Programme fees depend on the level and duration. Please contact admissions for detailed fee structures. We also offer scholarship opportunities for qualified students.",
              },
              {
                q: "Are there part-time or weekend options?",
                a: "Most programmes are full-time. However, we are expanding our evening and weekend options for working professionals. Contact admissions for current availability.",
              },
              {
                q: "What kind of clinical placements do students get?",
                a: "Students undertake clinical rotations at leading hospitals and healthcare facilities across the country. This practical exposure is integral to all our medical programmes.",
              },
              {
                q: "Are the programmes accredited?",
                a: "Yes, all our programmes are fully accredited by the relevant national and international healthcare regulatory bodies.",
              },
            ].map((faq, idx) => (
              <details key={idx} className="group bg-white p-6 rounded-lg shadow-sm">
                <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
                  {faq.q}
                  <span className="group-open:rotate-180 transition">
                    <ChevronRight size={20} />
                  </span>
                </summary>
                <p className="mt-4 text-gray-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-xl text-blue-100 mb-8">Choose your preferred programme and start your journey today</p>
          <Link href="/admissions">
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
              Start Application
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
