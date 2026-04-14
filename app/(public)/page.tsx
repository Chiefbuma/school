import PublicLayout from "@/components/layouts/PublicLayout";
import Link from "next/link";
import { ChevronRight, Star, Users, BookOpen, Award } from "lucide-react";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900 py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-blue-500/30 rounded-full text-sm font-semibold mb-4">
                🎓 Premier Medical Training Institute
              </span>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Excellence in Healthcare Education
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Transforming dedicated individuals into competent healthcare professionals through world-class medical training and clinical excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/admissions">
                  <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition flex items-center gap-2">
                    Apply Now <ChevronRight size={20} />
                  </button>
                </Link>
                <Link href="/programmes">
                  <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition">
                    View Programmes
                  </button>
                </Link>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="bg-gradient-to-br from-blue-400 to-blue-300 rounded-lg p-8 shadow-2xl">
                <div className="space-y-4">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="bg-white/20 backdrop-blur rounded-lg p-4 text-white">
                      <p className="font-semibold">Medical Programme {item}</p>
                      <p className="text-sm text-blue-100">Comprehensive healthcare training</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: "Students", value: "2,500+", icon: Users },
              { label: "Programmes", value: "12+", icon: BookOpen },
              { label: "Graduation Rate", value: "94%", icon: Award },
              { label: "Years Excellence", value: "25+", icon: Star },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center">
                  <Icon className="mx-auto w-12 h-12 text-blue-600 mb-4" />
                  <p className="text-4xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-gray-600 mt-2">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Programmes */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Programmes</h2>
            <p className="text-xl text-gray-600">Choose from our accredited medical training programmes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Certificate Programmes",
                duration: "1 Year",
                description: "Shorter, focused medical certificate courses for healthcare professionals looking to upskill",
                features: ["Clinical skills", "Lab work", "Internship"],
                color: "from-blue-500 to-blue-600",
              },
              {
                title: "Diploma Programmes",
                duration: "2 Years",
                description: "Comprehensive diploma courses in various healthcare specialties with hands-on clinical training",
                features: ["Theory & practice", "Clinical rotation", "Certification"],
                color: "from-purple-500 to-purple-600",
                featured: true,
              },
              {
                title: "Degree Programmes",
                duration: "3-4 Years",
                description: "Advanced bachelor degree programmes in medical sciences and clinical practice",
                features: ["Research", "Advanced skills", "Honours"],
                color: "from-green-500 to-green-600",
              },
            ].map((prog, idx) => (
              <div
                key={idx}
                className={`relative rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-300 ${
                  prog.featured ? "md:scale-105 ring-2 ring-yellow-400" : ""
                }`}
              >
                <div className={`bg-gradient-to-r ${prog.color} p-8 text-white h-48 flex flex-col justify-between`}>
                  <div>
                    <h3 className="text-2xl font-bold">{prog.title}</h3>
                    <p className="text-sm opacity-90 mt-2">{prog.duration}</p>
                  </div>
                  {prog.featured && (
                    <span className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                      Popular
                    </span>
                  )}
                </div>
                <div className="p-6 bg-white">
                  <p className="text-gray-600 mb-4">{prog.description}</p>
                  <ul className="space-y-2 mb-6">
                    {prog.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <ChevronRight size={16} className="text-blue-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/programmes?type=${prog.title.toLowerCase()}`}>
                    <button className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition">
                      Learn More
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-900 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-16 text-center">Why Choose Medical College</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "World-Class Faculty",
                description: "Learn from highly qualified instructors with extensive healthcare experience and international credentials.",
              },
              {
                title: "Modern Facilities",
                description: "State-of-the-art laboratories, simulation centers, and clinical training infrastructure.",
              },
              {
                title: "Clinical Exposure",
                description: "Hands-on training with leading teaching hospitals and clinical partners across the region.",
              },
              {
                title: "Career Support",
                description: "Comprehensive career guidance, internship placements, and alumni network support.",
              },
              {
                title: "Accreditation",
                description: "Fully accredited programmes recognized by national and international healthcare bodies.",
              },
              {
                title: "Scholarship Opportunities",
                description: "Diverse scholarship and financial aid programs for qualified students.",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500">
                    <ChevronRight size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-16 text-center">Student Testimonials</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Kipchoge",
                role: "Nursing Graduate",
                text: "The medical college provided exceptional clinical training that prepared me perfectly for my career. The faculty guidance was invaluable.",
              },
              {
                name: "Dr. James Kariuki",
                role: "Diploma Alumnus",
                text: "Outstanding facilities and practical experience. I'm now working at a leading hospital, and I credit my success to this institution.",
              },
              {
                name: "Mary Wanjiru",
                role: "Current Student",
                text: "Best decision I ever made. The supportive environment and quality education make every day worthwhile.",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold">Latest News & Events</h2>
            <Link href="/news">
              <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2">
                View All <ChevronRight size={20} />
              </button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                date: "Apr 12, 2026",
                title: "2024 Graduation Ceremony - Celebrating Our Graduates",
                excerpt: "Join us as we celebrate 500+ graduates who have completed their medical training programmes.",
              },
              {
                date: "Apr 8, 2026",
                title: "New Clinical Partnership with Regional Hospitals",
                excerpt: "Expanded clinical training opportunities for our students through partnerships with leading healthcare facilities.",
              },
              {
                date: "Apr 1, 2026",
                title: "Admission Deadline Extended - Last Chance to Apply",
                excerpt: "The application deadline has been extended to April 30th for all programmes. Apply now to join our next intake.",
              },
            ].map((news, idx) => (
              <article key={idx} className="group">
                <div className="bg-gray-200 h-48 rounded-lg mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                    <p className="text-white text-center px-4">Featured Image</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-2">{news.date}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                  {news.title}
                </h3>
                <p className="text-gray-600">{news.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Medical Career?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Apply now and take the first step towards becoming a healthcare professional
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <Link href="/admissions">
              <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
                Apply Now
              </button>
            </Link>
            <Link href="/contact">
              <button className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
