import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Email configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.subject || !body.message) {
      return NextResponse.json(
        {
          success: false,
          message: 'Please fill in all required fields',
          errors: {
            name: !body.name ? ['Name is required'] : [],
            email: !body.email ? ['Email is required'] : [],
            subject: !body.subject ? ['Subject is required'] : [],
            message: !body.message ? ['Message is required'] : [],
          }
        },
        { status: 422 }
      );
    }

    // Save to Laravel backend
    const response = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    const slug = data.data.slug;
    const referenceNumber = data.data.reference_number;

    // Send email to admin
    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || 'noreply@infinitechadvertisingcorporation.com',
        to: process.env.ADMIN_EMAIL || 'decastrojustin321@gmail.com',
        subject: `New Contact Inquiry - ${body.subject}`,
        html: generateAdminEmailHTML(body, slug),
      });
    } catch (emailError) {
      console.error('Failed to send admin email:', emailError);
    }

    // Send confirmation email to user
    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || 'noreply@infinitechadvertisingcorporation.com',
        to: body.email,
        subject: `Thank you for contacting us - Ref: ${referenceNumber}`,
        html: generateUserEmailHTML(body, slug),
      });
    } catch (emailError) {
      console.error('Failed to send user confirmation email:', emailError);
    }

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been submitted successfully!',
      data: {
        slug: slug,
        reference_number: referenceNumber,
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while submitting your inquiry. Please try again.',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json(
        {
          success: false,
          message: 'Slug parameter is required'
        },
        { status: 400 }
      );
    }

    const response = await fetch(`${API_URL}/api/contact/${slug}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data);

  } catch (error) {
    console.error('Contact inquiry fetch error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred while fetching the inquiry.',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

function generateAdminEmailHTML(data: any, slug: string) {
  const currentDate = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(to right, #f97316, #ea580c); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0;">New Contact Inquiry</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Insurance Inquiry Form Submission</p>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border: 1px solid #ddd; border-top: none;">
            <div style="background: #fff7ed; border: 2px solid #f97316; padding: 15px; border-radius: 4px; text-align: center; margin: 20px 0;">
                <strong>Reference Number:</strong> ${slug}
            </div>

            <div style="margin-bottom: 20px;">
                <div style="font-weight: bold; color: #f97316; margin-bottom: 5px;">Date Submitted:</div>
                <div style="background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #f97316;">${currentDate}</div>
            </div>

            <div style="margin-bottom: 20px;">
                <div style="font-weight: bold; color: #f97316; margin-bottom: 5px;">Full Name:</div>
                <div style="background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #f97316;">${data.name}</div>
            </div>

            <div style="margin-bottom: 20px;">
                <div style="font-weight: bold; color: #f97316; margin-bottom: 5px;">Email Address:</div>
                <div style="background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #f97316;">${data.email}</div>
            </div>

            ${data.phone ? `
            <div style="margin-bottom: 20px;">
                <div style="font-weight: bold; color: #f97316; margin-bottom: 5px;">Phone Number:</div>
                <div style="background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #f97316;">${data.phone}</div>
            </div>
            ` : ''}

            <div style="margin-bottom: 20px;">
                <div style="font-weight: bold; color: #f97316; margin-bottom: 5px;">Subject:</div>
                <div style="background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #f97316;">${data.subject}</div>
            </div>

            <div style="margin-bottom: 20px;">
                <div style="font-weight: bold; color: #f97316; margin-bottom: 5px;">Message:</div>
                <div style="background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #f97316; white-space: pre-wrap;">${data.message}</div>
            </div>
        </div>

        <div style="background: #1e293b; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px;">
            <p style="margin: 0;">This is an automated message from your Contact Form</p>
            <p style="margin: 5px 0 0 0; opacity: 0.8;">Please respond to the customer's inquiry at your earliest convenience</p>
        </div>
    </div>
</body>
</html>
  `;
}

function generateUserEmailHTML(data: any, slug: string) {
  const currentDate = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(to right, #f97316, #ea580c); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0;">Thank You for Contacting Us!</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">We've received your inquiry</p>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border: 1px solid #ddd; border-top: none;">
            <p>Dear ${data.name},</p>
            
            <p>Thank you for reaching out to us regarding your insurance needs. We have successfully received your inquiry and our team will review it shortly.</p>

            <div style="background: #fff7ed; border: 2px solid #f97316; padding: 15px; border-radius: 4px; text-align: center; margin: 20px 0; font-size: 18px;">
                <strong>Your Reference Number:</strong><br>
                <span style="color: #f97316; font-size: 24px; font-weight: bold;">${slug}</span>
            </div>

            <p style="font-size: 14px; color: #666;">Please save this reference number for future correspondence.</p>

            <div style="background: white; padding: 15px; border-radius: 4px; margin: 20px 0; border-left: 3px solid #f97316;">
                <h3 style="margin-top: 0; color: #f97316;">Inquiry Summary</h3>
                <p><strong>Subject:</strong> ${data.subject}</p>
                <p><strong>Submitted on:</strong> ${currentDate}</p>
                <p><strong>Your Message:</strong></p>
                <p style="white-space: pre-wrap; background: #f9f9f9; padding: 10px; border-radius: 4px;">${data.message}</p>
            </div>

            <p>Our team typically responds within 1-2 business days. If you have any urgent concerns, please don't hesitate to call us directly.</p>

            <div style="background: white; padding: 15px; border-radius: 4px; margin: 20px 0;">
                <h3 style="margin-top: 0; color: #f97316;">Contact Information</h3>
                <p><strong>Phone:</strong> 8-817 3031 - 34 & 45</p>
                <p><strong>Email:</strong> intrastrata@gmail.com</p>
                <p><strong>Address:</strong> 8F/88 Corporate Center Building<br>
                   Sedeno Cor. Valero Sts, Salcedo Village<br>
                   Makati City</p>
                <p><strong>Office Hours:</strong> Monday to Saturday, 8AM to 5PM</p>
            </div>

            <p>We look forward to assisting you with your insurance needs!</p>

            <p>Best regards,<br>
            <strong>The Insurance Team</strong></p>
        </div>

        <div style="background: #1e293b; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px;">
            <p style="margin: 0;">This is an automated confirmation email</p>
            <p style="margin: 5px 0 0 0; opacity: 0.8;">Please do not reply to this email. Use the contact information above for inquiries.</p>
        </div>
    </div>
</body>
</html>
  `;
}