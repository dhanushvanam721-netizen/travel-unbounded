import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Contact from '@/models/Contact';

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { fullName, countryCode, contactNumber, email } = body;

    // Save entry to MongoDB
    const newContact = await Contact.create({
      fullName,
      countryCode,
      contactNumber,
      email,
    });

    return NextResponse.json(
      { success: true, data: newContact },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}