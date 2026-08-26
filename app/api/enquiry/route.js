import { NextResponse } from 'next/server';
import { z } from 'zod';

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  countryCode: z.string().min(1, 'Country code required'),
  contactNumber: z.string().min(7, 'Invalid contact number'),
  email: z.string().email('Invalid email address'),
  dateOfTravel: z.string().refine((date) => new Date(date) > new Date(), {
    message: 'Date of travel must be in the future',
  }),
  numberOfPeople: z.number().min(1, 'At least 1 person is required'),
  hotelCategory: z.enum(['Standard', 'Deluxe', 'Luxury']),
  numberOfChildren: z.number().min(0).default(0),
});

export async function POST(request) {
  try {
    const body = await request.json();

    const validationResult = enquirySchema.safeParse({
      ...body,
      numberOfPeople: Number(body.numberOfPeople),
      numberOfChildren: Number(body.numberOfChildren || 0),
    });

    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0]?.message || 'Validation failed';
      return NextResponse.json(
        { success: false, error: firstError },
        { status: 400 }
      );
    }

    // Mock successful submission logging
    console.log('✅ Enquiry Received Successfully:', validationResult.data);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Enquiry submitted successfully!',
        data: validationResult.data 
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Server error occurred' },
      { status: 500 }
    );
  }
}