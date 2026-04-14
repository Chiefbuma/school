import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function AdmissionsPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Admissions</h1>
          <p className="text-xl text-blue-100">Start your journey in medical education</p>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Admission Requirements</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Certificate Programmes",
                requirements: [
                  "KCSE Certificate with Minimum Grade C+",
                  "Credit in Biology, Chemistry, or Physics",
                  "Pass English and Mathematics",
                  "Age: Minimum 18 years",
                  "Medical examination clearance",
                ],
              },
              {
                title: "Diploma Programmes",
                requirements: [
                  "KCSE Certificate with Grade C+ or above",
                  "Strong performance in sciences",
                  "Certificate in healthcare (preferred)",
                  "Age: Minimum 20 years",
                  "Medical examination clearance",
                ],
              },
              {
                title: "Degree Programmes",
                requirements: [
                  "Diploma in relevant field",
                  "KCSE with Grade B+ or above",
                  "Certificate holders may apply with experience",
                  "Age: Minimum 21 years",
                  "Medical examination clearance",
                ],
              },
            ].map((prog, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">{prog.title}</h3>
                <ul className="space-y-3">
                  {prog.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <ChevronRight size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Application Process</h2>
          
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: 1,
                  title: "Register Online",
                  description: "Create an account on our admission portal and fill in basic information",
                },
                {
                  step: 2,
                  title: "Complete Application Form",
                  description: "Fill in all required fields including personal, educational, and contact information",
                },
                {
                  step: 3,
                  title: "Upload Documents",
                  description: "Submit digital copies of KCSE certificate, passport photo, and other required documents",
                },
                {
                  step: 4,
                  title: "Pay Application Fee",
                  description: "Non-refundable application fee: KES 2,000 via M-Pesa, Bank, or Card",
                },
                {
                  step: 5,
                  title: "Application Review",
                  description: "Our admissions team reviews your application (processing time: 2-4 weeks)",
                },
                {
                  step: 6,
                  title: "Receive Offer Letter",
                  description: "Qualified applicants receive offer letter via email with admission conditions",
                },
                {
                  step: 7,
                  title: "Confirm Enrollment",
                  description: "Pay tuition deposit and complete medical examination before enrollment",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-600 text-white font-bold">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Important Dates</h2>
          
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              { date: "April 30, 2026", event: "Application Deadline" },
              { date: "May 10 - May 24, 2026", event: "Application Review Period" },
              { date: "May 25, 2026", event: "Offer Letters Released" },
              { date: "June 15, 2026", event: "Enrollment Confirmation Deadline" },
              { date: "July 06, 2026", event: "Orientation Programme" },
              { date: "July 13, 2026", event: "Classes Begin" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-600"
              >
                <span className="font-semibold text-gray-900">{item.event}</span>
                <span className="text-blue-600 font-bold">{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Required Documents</h2>
          
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
            <ul className="space-y-4">
              {[
                "KCSE Certificate (original or certified copy)",
                "National ID or Passport (copy)",
                "Passport-size photograph (4x6cm)",
                "Birth Certificate (copy)",
                "Previous education certificates (if applicable)",
                "Medical examination report",
                "Proof of address",
              ].map((doc, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 h-6 w-6 text-blue-600 font-bold">✓</div>
                  <span className="text-gray-700">{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 p-4 bg-blue-50 rounded text-sm text-gray-700">
              📝 <strong>Note:</strong> All documents must be in digital format (PDF, JPG, PNG) and not exceed 5MB per file.
              Ensure clear, legible copies for successful processing.
            </p>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Fee Structure</h2>
          
          <div className="max-w-2xl mx-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="px-6 py-4 text-left">Item</th>
                  <th className="px-6 py-4 text-left">Amount (KES)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { item: "Application Fee", amount: "2,000" },
                  { item: "Admission Fee", amount: "5,000" },
                  { item: "Tuition Fee (per semester)", amount: "Variable by programme" },
                  { item: "Accommodation (per semester)", amount: "25,000 - 35,000" },
                  { item: "Medical Examination", amount: "2,500" },
                ].map((row, idx) => (
                  <tr key={idx} className={`border-b ${idx % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                    <td className="px-6 py-4 text-gray-900">{row.item}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="max-w-2xl mx-auto mt-8 p-6 bg-green-50 rounded-lg">
            <p className="text-green-900">
              💰 <strong>Scholarships Available:</strong> We offer merit-based and need-based scholarships for qualified students.
              Contact the financial aid office for more information.
            </p>
          </div>
        </div>
      </section>

      {/* Apply Now CTA */}
      <section className="bg-blue-600 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Apply?</h2>
          <p className="text-xl text-blue-100 mb-8">Take the first step towards your medical career</p>
          <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
            Start Application
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {[
              {
                q: "What is the application deadline?",
                a: "Applications are accepted until April 30, 2026. Late applications may be considered on a rolling basis subject to available slots.",
              },
              {
                q: "Can I apply for multiple programmes?",
                a: "Yes, you can apply for up to 2 programmes. Indicate your preference order during the application process.",
              },
              {
                q: "How long does the application review take?",
                a: "Typically 2-4 weeks. We review applications on a rolling basis and notify applicants via email.",
              },
              {
                q: "Is financial aid available?",
                a: "Yes, we offer scholarships and flexible payment plans. Contact our financial aid office for details.",
              },
              {
                q: "Can I defer my admission?",
                a: "Request for deferment must be made in writing. Admissions are normally deferred for one intake cycle.",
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
    </div>
  );
}
