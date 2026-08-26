import BookingForm from '@/components/BookingForm';

export const metadata = {
  title: "Contact & Booking | Travel Unbounded",
  description: "Plan your custom travel itinerary with Travel Unbounded experts.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
          Plan Your Custom Journey
        </h1>
        <p className="text-lg text-slate-600">
          Fill out your travel requirements below, and our experts will curate a personalized itinerary for you.
        </p>
      </div>

      <BookingForm />
    </main>
  );
}
