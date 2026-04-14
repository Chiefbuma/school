// Reusable hero component for public pages
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface HeroProps {
  title: string;
  subtitle: string;
  breadcrumbs?: { label: string; href?: string }[];
  cta?: { text: string; href: string; variant?: "primary" | "secondary" };
}

export function PageHero({ title, subtitle, breadcrumbs, cta }: HeroProps) {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        <p className="text-xl text-blue-100 mb-6">{subtitle}</p>
        
        {breadcrumbs && (
          <div className="flex items-center gap-2 text-blue-100">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition">
                    {crumb.label}
                  </Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && <ChevronRight size={20} className="text-blue-200" />}
              </React.Fragment>
            ))}
          </div>
        )}

        {cta && (
          <div className="mt-8">
            <Link href={cta.href}>
              <button
                className={`px-8 py-3 rounded-lg font-bold transition flex items-center gap-2 ${
                  cta.variant === "secondary"
                    ? "border-2 border-white text-white hover:bg-white/10"
                    : "bg-white text-blue-600 hover:bg-gray-100"
                }`}
              >
                {cta.text} {cta.variant !== "secondary" && <ChevronRight size={20} />}
              </button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// Reusable stat card component
interface StatProps {
  icon: React.ComponentType<{ size: number; className: string }>;
  value: string;
  label: string;
}

export function StatCard({ icon: Icon, value, label }: StatProps) {
  return (
    <div className="text-center">
      <Icon size={48} className="mx-auto w-12 h-12 text-blue-600 mb-4" />
      <p className="text-4xl font-bold text-gray-900">{value}</p>
      <p className="text-gray-600 mt-2">{label}</p>
    </div>
  );
}

// Reusable program card component
interface ProgramCardProps {
  title: string;
  duration: string;
  description: string;
  features: string[];
  color: string;
  featured?: boolean;
  onLearnMore?: () => void;
}

export function ProgramCard({
  title,
  duration,
  description,
  features,
  color,
  featured,
  onLearnMore,
}: ProgramCardProps) {
  return (
    <div className={`relative rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-300 ${
      featured ? "md:scale-105 ring-2 ring-yellow-400" : ""
    }`}>
      <div className={`bg-gradient-to-r ${color} p-8 text-white h-48 flex flex-col justify-between`}>
        <div>
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="text-sm opacity-90 mt-2">{duration}</p>
        </div>
        {featured && (
          <span className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
            Popular
          </span>
        )}
      </div>
      <div className="p-6 bg-white">
        <p className="text-gray-600 mb-4">{description}</p>
        <ul className="space-y-2 mb-6">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-gray-700">
              <ChevronRight size={16} className="text-blue-600" />
              {feature}
            </li>
          ))}
        </ul>
        <button
          onClick={onLearnMore}
          className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
        >
          Learn More
        </button>
      </div>
    </div>
  );
}

// Reusable feature card with section heading
interface FeatureProps {
  title: string;
  description: string;
  icon?: React.ComponentType<{ size: number; className: string }>;
}

export function FeatureCard({ title, description, icon: Icon }: FeatureProps) {
  return (
    <div className="flex gap-6">
      {Icon && (
        <div className="flex-shrink-0">
          <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500">
            <Icon size={24} className="text-white" />
          </div>
        </div>
      )}
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

// Reusable news/article card
interface NewsCardProps {
  date: string;
  category: string;
  title: string;
  excerpt: string;
  imageBg?: string;
  onRead?: () => void;
}

export function NewsCard({
  date,
  category,
  title,
  excerpt,
  imageBg = "bg-blue-400",
  onRead,
}: NewsCardProps) {
  return (
    <article className="group">
      <div className={`${imageBg} h-48 rounded-lg mb-4 overflow-hidden`}></div>
      <p className="text-sm text-gray-500 mb-2">{date}</p>
      <span className="text-xs font-bold text-blue-600 uppercase">{category}</span>
      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
        {title}
      </h3>
      <p className="text-gray-600 line-clamp-2">{excerpt}</p>
      <button
        onClick={onRead}
        className="mt-4 text-blue-600 font-semibold hover:text-blue-700 transition"
      >
        Read More →
      </button>
    </article>
  );
}
