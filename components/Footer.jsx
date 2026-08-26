import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Travel Unbounded</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            India's Most Trusted Experiential Travel Experts. Crafting bespoke journeys across nature, culture, and luxury.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-emerald-400">Home</Link></li>
            <li><Link href="/about" className="hover:text-emerald-400">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-400">Book Now</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Headquarters</h4>
          <p className="text-sm text-slate-400">
            541, 7th Main Rd, HAL 2nd Stage,<br />
            Indiranagar, Bengaluru – 560008, India
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Travel Unbounded. All rights reserved.
      </div>
    </footer>
  );
}