import Link from "next/link";

export default function NewsPage() {
  const news = [
    {
      date: "Apr 12, 2026",
      category: "Events",
      title: "2024 Graduation Ceremony - Celebrating Our Graduates",
      excerpt: "Join us as we celebrate 500+ graduates who have successfully completed their medical training programmes.",
      image: "bg-green-500",
    },
    {
      date: "Apr 8, 2026",
      category: "Partnership",
      title: "New Clinical Partnership with Regional Hospitals",
      excerpt: "Expanded clinical training opportunities for our students through partnerships with leading healthcare facilities.",
      image: "bg-purple-500",
    },
    {
      date: "Apr 1, 2026",
      category: "Admissions",
      title: "Admission Deadline Extended - Last Chance to Apply",
      excerpt: "The application deadline has been extended to April 30th for all programmes. Apply now to join our next intake.",
      image: "bg-blue-500",
    },
    {
      date: "Mar 25, 2026",
      category: "Innovation",
      title: "Launch of New Simulation Center",
      excerpt: "State-of-the-art simulation facility now operational for enhanced clinical training and skills development.",
      image: "bg-indigo-500",
    },
    {
      date: "Mar 15, 2026",
      category: "News",
      title: "Recognition: Medical College Ranked Top 3 in East Africa",
      excerpt: "The institution has been recognized among the top medical training colleges in the East African region.",
      image: "bg-blue-600",
    },
    {
      date: "Mar 1, 2026",
      category: "Events",
      title: "Healthcare Innovation Forum 2026",
      excerpt: "Annual forum bringing together healthcare professionals to discuss innovation, research, and best practices.",
      image: "bg-teal-500",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">News & Events</h1>
          <p className="text-xl text-blue-100">Stay updated with the latest from Medical College</p>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {news.length > 0 && (
            <div className="bg-white rounded-lg overflow-hidden shadow-lg mb-12">
              <div className="md:grid md:grid-cols-2">
                <div className={`${news[0].image} h-80 md:h-full`}></div>
                <div className="p-8 flex flex-col justify-center">
                  <span className="text-sm font-bold text-blue-600 uppercase mb-2">{news[0].category}</span>
                  <p className="text-sm text-gray-500 mb-2">{news[0].date}</p>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{news[0].title}</h2>
                  <p className="text-gray-600 mb-6">{news[0].excerpt}</p>
                  <Link href="#" className="text-blue-600 font-semibold hover:text-blue-700">
                    Read Full Story →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Recent News & Announcements</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.slice(1).map((item, idx) => (
              <article key={idx} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                <div className={`${item.image} h-40`}></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-600 uppercase">{item.category}</span>
                    <span className="text-xs text-gray-500">{item.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{item.excerpt}</p>
                  <Link href="#" className="text-blue-600 font-semibold hover:text-blue-700">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Events Calendar */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Upcoming Events</h2>
          
          <div className="space-y-4">
            {[
              { date: "Apr 20", event: "Student Orientation Programme", location: "Main Campus" },
              { date: "May 5", event: "Open Day & Campus Tour", location: "Main Campus" },
              { date: "May 15", event: "Healthcare Innovation Workshop", location: "Auditorium" },
              { date: "June 1", event: "Clinical Skills Assessment", location: "Simulation Center" },
              { date: "June 15", event: "Research Presentation Seminar", location: "Lecture Hall" },
            ].map((event, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-600 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm text-gray-500 mb-1">{event.date}</p>
                  <h3 className="text-lg font-semibold text-gray-900">{event.event}</h3>
                  <p className="text-sm text-gray-600">{event.location}</p>
                </div>
                <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50 transition">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-blue-100 mb-8">Subscribe to receive the latest news and events direct to your email</p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-blue-600 font-bold rounded hover:bg-gray-100 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
