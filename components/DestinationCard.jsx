import Link from 'next/link';

export default function DestinationCard({ destination }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between border border-slate-100">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 right-3 bg-slate-900/80 text-white text-xs px-2.5 py-1 rounded-full uppercase tracking-wider">
          {destination.country}
        </span>
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">{destination.name}</h3>
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{destination.description}</p>
        </div>
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block">Starting from</span>
            <span className="text-lg font-bold text-emerald-600">{destination.price}</span>
          </div>
          <Link
            href={`/contact?destination=${encodeURIComponent(destination.name)}`}
            className="bg-slate-900 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
}