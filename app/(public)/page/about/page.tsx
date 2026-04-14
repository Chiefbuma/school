import { Award, Users, Globe, Heart } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-blue-100">Excellence in Medical Education & Healthcare Training</p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {[
              {
                title: "Our Mission",
                description: "To provide world-class medical education and training that produces competent, ethical, and compassionate healthcare professionals committed to improving public health.",
                icon: Heart,
              },
              {
                title: "Our Vision",
                description: "To be a leading center of excellence in medical training, recognized regionally and internationally for innovation, quality, and contribution to healthcare advancement.",
                icon: Globe,
              },
              {
                title: "Our Values",
                description: "Excellence, Integrity, Compassion, Innovation, Collaboration, and Commitment to continuous improvement and professional development.",
                icon: Award,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="text-center">
                  <Icon className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* History & Background */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Story</h2>
          <div className="max-w-4xl mx-auto space-y-6 text-gray-700 leading-relaxed">
            <p>
              Founded in 1998, Medical College has grown from a small training institute into a premier center of
              excellence for medical education in East Africa. Our journey began with a vision to transform healthcare
              education by combining rigorous academic training with practical clinical experience.
            </p>
            <p>
              Over the past 25 years, we have trained over 10,000 healthcare professionals who are now working in
              hospitals, clinics, and health centers across Kenya and the region. Our graduates are recognized for their
              clinical competence, professionalism, and dedication to patient care.
            </p>
            <p>
              Our institution has continuously evolved to meet changing healthcare needs. We have invested in modern
              facilities, partnered with leading hospitals, and expanded our programme offerings to include certificate,
              diploma, and degree programmes in nursing, pharmacy, medical laboratory science, and emergency care.
            </p>
            <p>
              Today, we stand as a beacon of educational excellence, committed to developing healthcare professionals who
              will lead innovation and improvement in healthcare delivery across Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Leadership Team</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: "Dr. Samuel Kipchoge", title: "Principal" },
              { name: "Dr. Mary Njoroge", title: "Academic Dean" },
              { name: "Mr. James Kariuki", title: "Finance Director" },
              { name: "Dr. Susan Wanjiru", title: "Clinical Director" },
            ].map((leader, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg h-48 mb-4 flex items-center justify-center">
                  <Users size={60} className="text-white opacity-50" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{leader.name}</h3>
                <p className="text-gray-600">{leader.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="bg-gray-900 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Key Achievements</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Trained over 10,000 healthcare professionals since 1998",
              "94% employment rate for graduates within 3 months of graduation",
              "Partnerships with 15+ leading hospitals and healthcare facilities",
              "100% accreditation compliance with national and international standards",
              "Investment of KES 500M+ in modern training facilities and equipment",
              "Recognition as a leading medical training institution in East Africa",
              "Expanding research and innovation programmes for graduates",
              "Scholarship programme supporting 200+ students annually",
            ].map((achievement, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-500">
                    <span className="text-white font-bold">✓</span>
                  </div>
                </div>
                <p className="text-lg">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Accreditations & Affiliations</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { body: "Commission for University Education (CUE)" },
              { body: "Kenya Medical Practitioners and Dentists Board (KMPDB)" },
              { body: "Association of Medical Teaching Institutions" },
            ].map((accred, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-blue-600"
              >
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <p className="font-semibold text-gray-900">{accred.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">State-of-the-Art Facilities</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Simulation Centers",
                description: "High-fidelity manikins and simulation labs for safe, realistic clinical training",
              },
              {
                title: "Teaching Hospitals",
                description: "Clinical rotations at affiliated teaching hospitals with diverse patient populations",
              },
              {
                title: "Laboratory",
                description: "Fully equipped medical and clinical laboratories with modern diagnostic equipment",
              },
              {
                title: "Library & Learning Resources",
                description: "Comprehensive digital and physical library with access to medical journals and databases",
              },
              {
                title: "Lecture Halls",
                description: "Modern, technology-enabled lecture halls with interactive learning systems",
              },
              {
                title: "Student Accommodation",
                description: "Safe, comfortable residential facilities for students from across the country",
              },
            ].map((facility, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{facility.title}</h3>
                <p className="text-gray-600">{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl text-blue-100 mb-8">Become part of a legacy of medical excellence</p>
          <Link href="/admissions">
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
              Apply Now
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
