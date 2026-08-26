'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const today = new Date().toISOString().split('T')[0];

const schema = z.object({
  fullName: z.string().min(2, 'Full Name is required'),
  countryCode: z.string().min(1, 'Select code'),
  contactNumber: z.string().min(7, 'Enter valid contact number'),
  email: z.string().email('Enter a valid email address'),
  dateOfTravel: z.string().refine((val) => new Date(val) > new Date(), {
    message: 'Date must be in the future',
  }),
  numberOfPeople: z.coerce.number().min(1, 'Minimum 1 person required'),
  hotelCategory: z.enum(['Standard', 'Deluxe', 'Luxury'], {
    errorMap: () => ({ message: 'Please select a hotel category' }),
  }),
  numberOfChildren: z.coerce.number().min(0, 'Cannot be negative').default(0),
});

export default function BookingForm({ initialDestination = '' }) {
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      countryCode: '+91',
      numberOfPeople: 1,
      numberOfChildren: 0,
      hotelCategory: 'Standard',
    },
  });

  const onSubmit = async (data) => {
    setStatus({ loading: true, success: false, error: null });
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const contentType = res.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        const result = await res.json();
        if (res.ok && result.success) {
          setStatus({ loading: false, success: true, error: null });
          reset();
        } else {
          throw new Error(result.error || 'Failed to submit enquiry');
        }
      } else {
        const textResponse = await res.text();
        console.error('Server response error:', textResponse);
        throw new Error(`Server returned status ${res.status} (${res.statusText}).`);
      }
    } catch (err) {
      console.error('Submission error:', err);
      setStatus({ loading: false, success: false, error: err.message });
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 max-w-2xl mx-auto">
      {status.success && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start space-x-3 text-emerald-800">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-base">Enquiry Submitted!</h4>
            <p className="text-sm">Thank you! Our travel expert will contact you within 24 hours.</p>
          </div>
        </div>
      )}

      {status.error && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start space-x-3 text-rose-800">
          <AlertCircle className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-base">Submission Error</h4>
            <p className="text-sm leading-relaxed">{status.error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {initialDestination && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700">
            Enquiring for: <span className="font-bold text-slate-900">{initialDestination}</span>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
          <input
            {...register('fullName')}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            placeholder="John Doe"
          />
          {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName.message}</p>}
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Code *</label>
            <select
              {...register('countryCode')}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
            >
              <option value="+91">+91 (IN)</option>
              <option value="+1">+1 (US)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+254">+254 (KE)</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Contact Number *</label>
            <input
              {...register('contactNumber')}
              type="tel"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="9876543210"
            />
            {errors.contactNumber && <p className="text-xs text-rose-500 mt-1">{errors.contactNumber.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
          <input
            {...register('email')}
            type="email"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date of Travel *</label>
            <input
              {...register('dateOfTravel')}
              type="date"
              min={today}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
            {errors.dateOfTravel && <p className="text-xs text-rose-500 mt-1">{errors.dateOfTravel.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Hotel Category *</label>
            <select
              {...register('hotelCategory')}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
            >
              <option value="Standard">Standard</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Luxury">Luxury</option>
            </select>
            {errors.hotelCategory && <p className="text-xs text-rose-500 mt-1">{errors.hotelCategory.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Adults *</label>
            <input
              {...register('numberOfPeople')}
              type="number"
              min="1"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
            {errors.numberOfPeople && <p className="text-xs text-rose-500 mt-1">{errors.numberOfPeople.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Children (Optional)</label>
            <input
              {...register('numberOfChildren')}
              type="number"
              min="0"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
            {errors.numberOfChildren && <p className="text-xs text-rose-500 mt-1">{errors.numberOfChildren.message}</p>}
          </div>
        </div>

        <button
          type="submit"
          disabled={status.loading}
          className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {status.loading ? <Loader2 className="animate-spin" /> : <span>Submit Travel Enquiry</span>}
        </button>
      </form>
    </div>
  );
}