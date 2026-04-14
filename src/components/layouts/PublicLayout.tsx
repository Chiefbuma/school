// Layout component for public pages
import React from "react";
import Link from "next/link";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Medical College - Excellence in Healthcare Education</title>
        <meta
          name="description"
          content="Premier medical training college offering certificate, diploma, and degree programmes"
        />
      </head>
      <body>
        {/* Navigation */}
        <nav className="border-b bg-white sticky top-0 z-50 shadow-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 justify-between items-center">
              <Link href="/" className="flex items-center">
                <span className="text-2xl font-bold text-blue-600">MedCollege</span>
              </Link>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-700 hover:text-blue-600 transition">
                  Home
                </Link>
                <Link href="/about" className="text-gray-700 hover:text-blue-600 transition">
                  About
                </Link>
                <Link href="/programmes" className="text-gray-700 hover:text-blue-600 transition">
                  Programmes
                </Link>
                <Link href="/admissions" className="text-gray-700 hover:text-blue-600 transition">
                  Admissions
                </Link>
                <Link href="/news" className="text-gray-700 hover:text-blue-600 transition">
                  News
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition">
                  Contact
                </Link>
                <Link href="/login" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">
                  Login
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main>{children}</main>

        {/* Footer */}
        <footer className="border-t bg-gray-900 text-gray-300">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-white mb-4">About College</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/about" className="hover:text-white transition">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white transition">
                      Leadership
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white transition">
                      Mission & Vision
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white transition">
                      Accreditations
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-white mb-4">Academics</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/programmes" className="hover:text-white transition">
                      Programmes
                    </Link>
                  </li>
                  <li>
                    <Link href="/programmes" className="hover:text-white transition">
                      Departments
                    </Link>
                  </li>
                  <li>
                    <Link href="/programmes" className="hover:text-white transition">
                      Curriculum
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-white mb-4">Admissions</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/admissions" className="hover:text-white transition">
                      Apply Now
                    </Link>
                  </li>
                  <li>
                    <Link href="/admissions" className="hover:text-white transition">
                      Requirements
                    </Link>
                  </li>
                  <li>
                    <Link href="/admissions" className="hover:text-white transition">
                      Fee Structure
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-white mb-4">Contact</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/contact" className="hover:text-white transition">
                      Contact Us
                    </Link>
                  </li>
                  <li>Email: info@medicalcollege.ac.ke</li>
                  <li>Phone: +254 20 XXX XXXX</li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition">
                      Office Hours
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <a href="#" className="text-center p-4 rounded hover:bg-gray-800 transition">
                  <span className="text-sm text-gray-400">Follow Us</span>
                </a>
              </div>
              
              <div className="text-center text-sm text-gray-500">
                <p>&copy; 2026 Medical College. All rights reserved.</p>
                <p className="mt-2">
                  <Link href="#" className="hover:text-white transition">
                    Privacy Policy
                  </Link>
                  {" | "}
                  <Link href="#" className="hover:text-white transition">
                    Terms of Service
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
