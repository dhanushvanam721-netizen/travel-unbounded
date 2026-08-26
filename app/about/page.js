import { MapPin, ShieldCheck, Compass, HeartHandshake, Headphones } from 'lucide-react';

export const metadata = {
  title: "About Us | Travel Unbounded",
  description: "Learn about India's most trusted experiential travel team.",
};

export default function About() {
  const offices = [
    {
      city: 'Bengaluru — Headquarters',
      address: '541, 7th Main Rd, HAL 2nd Stage\nIndiranagar, Bengaluru – 560008\nIndia',
    },
    {
      city: 'Kochi — Kerala Office',
      address: 'LR Towers, S Janatha Road\nPalavivatton, Kochi – 682025\nIndia',
    },
    {
      city: 'Nairobi — Kenya Office',
      address: 'Westpark Towers, Muthithi Road\nNairobi, P.O. Box 6950\nPostal Code 00100\nKenya',
    },
  ];

  const features = [
    {
      icon: <Compass className="w-8 h-8 text-emerald-600" />,
      title: 'Personally-Vetted Experiences',
      desc: 'Every luxury camp, safari lodge, and hidden trail is personally vetted by our leadership.',
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-emerald-600" />,
      title: 'Local Guides & Experts',
      desc: 'Travel with native naturalists and local guides who unlock true cultural depth.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-600" />,
      title: 'Custom Itineraries',
      desc: 'No cookie-cutter packages. Every itinerary is built from scratch around your preferences.',
    },
    {
      icon: <Headphones className="w-8 h-8 text-emerald-600" />,
      title: '24x7 Dedicated Support',
      desc: 'On-ground assistance from our local teams across India and East Africa at every step.',
    },
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Story Section */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Our Story</h1>
        <p className="text-lg text-slate-700 leading-relaxed mb-4">
          Travel Unbounded was born from a simple belief — that the best journeys aren&apos;t sold from a catalogue. They&apos;re built around the people taking them.
        </p>
        <p className="text-lg text-slate-700 leading-relaxed mb-4">
          Headquartered in Bangalore with offices in Kerala and Nairobi, we design trips that blend comfort, culture, and raw nature. Every destination, resort, and activity we recommend has been personally experienced by our team.
        </p>
        <p className="text-lg text-slate-700 leading-relaxed">
          From spotting the Big Five at dawn in the Masai Mara to cruising Ha Long Bay at sunset — we go where real stories are written, and we bring you along.
        </p>
      </div>

      {/* Why Choose Us */}
      <div className="mb-20">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Why Choose Travel Unbounded</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center">
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Offices Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Our Global Offices</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offices.map((office, idx) => (
            <div key={idx} className="bg-slate-900 text-white p-6 rounded-xl shadow-md">
              <div className="flex items-center space-x-2 text-emerald-400 mb-3">
                <MapPin size={20} />
                <h3 className="font-bold text-lg text-white">{office.city}</h3>
              </div>
              <p className="text-slate-300 text-sm whitespace-pre-line leading-relaxed">{office.address}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}