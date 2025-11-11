import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    // Await the params object (Next.js 15 change)
    const { slug } = await params;
    
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      console.error('NEXT_PUBLIC_API_URL is not defined');
      return NextResponse.json(
        { success: false, message: 'Server configuration error' },
        { status: 500 }
      );
    }
    
    // Decode the slug in case it's URL encoded
    const decodedSlug = decodeURIComponent(slug);
    
    console.log('=== Next.js API Route Debug ===');
    console.log('Request URL:', request.nextUrl.pathname);
    console.log('Raw slug:', slug);
    console.log('Decoded slug:', decodedSlug);
    console.log('API URL from env:', apiUrl);
    console.log('Full Laravel API URL:', `${apiUrl}/api/inquiries/${decodedSlug}`);

    if (!slug || slug === '[slug]') {
      return NextResponse.json(
        { success: false, message: 'Slug is required' },
        { status: 400 }
      );
    }

    console.log('Attempting to fetch from Laravel...');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    let response;
    try {
      // Use the decoded slug for the API call
      response = await fetch(`${apiUrl}/api/inquiries/${decodedSlug}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
        signal: controller.signal,
      });
    } catch (fetchError) {
      clearTimeout(timeoutId);
      console.error('Fetch error:', fetchError);
      
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        return NextResponse.json(
          { success: false, message: 'Request timeout. Is Laravel running on ' + apiUrl + '?' },
          { status: 504 }
        );
      }
      
      return NextResponse.json(
        { 
          success: false, 
          message: `Failed to connect to Laravel: ${fetchError instanceof Error ? fetchError.message : 'Unknown error'}.` 
        },
        { status: 500 }
      );
    }

    clearTimeout(timeoutId);

    console.log('Laravel Response Status:', response.status);
    console.log('Laravel Response OK:', response.ok);

    const contentType = response.headers.get('content-type');
    console.log('Content-Type:', contentType);

    const text = await response.text();
    console.log('Response length:', text.length);
    console.log('Response preview:', text.substring(0, 200));

    if (!text) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Empty response from Laravel. Check if Laravel server is running at ' + apiUrl 
        },
        { status: 500 }
      );
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      return NextResponse.json(
        { 
          success: false, 
          message: 'Invalid JSON from Laravel',
          debug: text.substring(0, 200)
        },
        { status: 500 }
      );
    }

    console.log('Parsed data:', data);

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || 'Inquiry not found' },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: error instanceof Error ? error.message : 'Internal server error' 
      },
      { status: 500 }
    );
  }
}