import { NextRequest, NextResponse } from 'next/server';

interface InquiryRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  product: string;
  message: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: InquiryRequest = await request.json();

    if (!body.firstName || !body.lastName || !body.email || !body.phone || !body.product || !body.message) {
      return NextResponse.json(
        { success: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      console.error('NEXT_PUBLIC_API_URL is not defined');
      return NextResponse.json(
        { success: false, message: 'Server configuration error' },
        { status: 500 }
      );
    }

    console.log('Submitting to Laravel API:', `${apiUrl}/api/inquiries`);

    const response = await fetch(`${apiUrl}/api/inquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        first_name: body.firstName,
        last_name: body.lastName,
        email: body.email,
        phone: body.phone,
        product: body.product,
        message: body.message,
      }),
    });

    const data = await response.json();
    console.log('Laravel Response:', data);

    if (!response.ok) {
      return NextResponse.json(
        { 
          success: false, 
          message: data.message || 'Failed to submit inquiry to backend',
          errors: data.errors || null
        },
        { status: response.status }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry submitted successfully',
        data: data.data
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('API Route Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      console.error('NEXT_PUBLIC_API_URL is not defined');
      return NextResponse.json(
        { success: false, message: 'Server configuration error' },
        { status: 500 }
      );
    }

    const response = await fetch(`${apiUrl}/api/inquiries`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      cache: 'no-store',
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || 'Failed to fetch inquiries' },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    console.error('GET Inquiries Error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}