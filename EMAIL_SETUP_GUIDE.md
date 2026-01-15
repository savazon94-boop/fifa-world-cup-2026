# How to Receive Noreply Emails for Free

## Overview
To receive emails sent from `noreply@fifawc2026.com`, you'll need to set up email infrastructure. Here are several free options:

## 🎯 Option 0: Using EmailJS (Recommended - Easiest & Free - 200 emails/month)

**EmailJS is the easiest option - it works entirely from the frontend, no backend needed!**

### Step 1: Sign Up for EmailJS
1. Go to https://www.emailjs.com
2. Click "Sign Up" and create a free account
3. Free tier includes: **200 emails per month**

### Step 2: Add Email Service
1. After logging in, go to **Email Services**
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (recommended - easiest)
   - **Outlook**
   - **Yahoo**
   - Or any custom SMTP server

#### For Gmail:
1. Click "Connect Account" next to Gmail
2. Select your Gmail account or create a new one
3. Authorize EmailJS to send emails
4. Your service is now connected!

### Step 3: Create Email Template
1. Go to **Email Templates** in the dashboard
2. Click **"Create New Template"**
3. Set up your template:

**Template Settings:**
- **Template Name**: `Order Confirmation`
- **Subject**: `Order Confirmation - {{order_id}}`

**Email Body** (HTML):
```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(to right, #00853F, #0A7B44); color: white; padding: 20px; text-align: center; }
    .content { background: #f9f9f9; padding: 20px; }
    .order-box { background: #fff3cd; border: 1px solid #ffc107; padding: 15px; margin: 15px 0; border-radius: 5px; }
    .info-box { background: #e7f3ff; border: 1px solid #2196F3; padding: 15px; margin: 15px 0; border-radius: 5px; }
    .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>FIFA World Cup 2026</h2>
      <p>Official Ticket Sales</p>
    </div>
    
    <div class="content">
      <p>Dear {{full_name}},</p>
      
      <p>Thank you for your purchase! We have received your order and it is currently pending confirmation.</p>
      
      <div class="order-box">
        <h3>Order ID: {{order_id}}</h3>
        <p><strong>Date:</strong> {{order_date}}</p>
      </div>
      
      <div class="info-box">
        <h3>Order Details</h3>
        <p><strong>Match:</strong> {{match_details}}</p>
        <p><strong>Venue:</strong> {{venue}}</p>
        <p><strong>Date:</strong> {{match_date}}</p>
        {{#package_name}}
        <p><strong>Package:</strong> {{package_name}}</p>
        {{/package_name}}
      </div>
      
      <div class="info-box">
        <h3>Payment Information</h3>
        <p><strong>Payment Method:</strong> {{payment_method}}</p>
        <p><strong>Total Amount:</strong> ${{total_amount}} USD</p>
      </div>
      
      <div class="order-box">
        <h3>Transaction Status: Pending</h3>
        <p>Your payment is being processed. You will receive another email once your transaction is confirmed and your tickets are ready.</p>
      </div>
      
      <p><strong>Important Information:</strong></p>
      <ul>
        <li>Please keep this order confirmation email for your records</li>
        <li>Your order ID is required for any inquiries about your purchase</li>
        <li>You will receive your tickets via email once payment is confirmed</li>
        <li>Confirmation typically takes 24-48 hours for bank transfers</li>
      </ul>
      
      <p>Need assistance? Contact us at support@fifawc2026.com or call +1 (416) 782-9354</p>
    </div>
    
    <div class="footer">
      <p>This is an automated message. Please do not reply to this email.</p>
      <p>© 2026 FIFA World Cup 2026 Official Ticket Sales. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
```

4. Save the template and note the **Template ID**

### Step 4: Get Your Credentials
From the EmailJS dashboard, copy:
- **Service ID** (from Email Services)
- **Template ID** (from Email Templates)
- **Public Key** (from Account → General → API Keys)

### Step 5: Install EmailJS in Your Project
```bash
npm install @emailjs/browser
```

### Step 6: Create Environment Variables
Create or update `.env.local`:
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### Step 7: Create Email Utility Function
Create `lib/emailjs.ts`:
```typescript
import emailjs from '@emailjs/browser';

interface SendEmailParams {
  toEmail: string;
  toName: string;
  orderId: string;
  matchDetails: string;
  venue: string;
  matchDate: string;
  packageName?: string;
  paymentMethod: string;
  totalAmount: number;
}

export const sendOrderConfirmationEmail = async (params: SendEmailParams) => {
  const templateParams = {
    full_name: params.toName,
    order_id: params.orderId,
    order_date: new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    }),
    match_details: params.matchDetails,
    venue: params.venue,
    match_date: params.matchDate,
    package_name: params.packageName || '',
    payment_method: params.paymentMethod,
    total_amount: params.totalAmount.toFixed(2),
    to_email: params.toEmail,
  };

  try {
    const response = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      templateParams,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    );

    console.log('Email sent successfully!', response.status, response.text);
    return { success: true, messageId: response.text };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, error };
  }
};
```

### Step 8: Update PaymentForm to Send Emails
Update `components/PaymentForm.tsx`:

```typescript
import { sendOrderConfirmationEmail } from '@/lib/emailjs';

// In your payment success handler:
const sendEmail = async () => {
  if (!formData.email || !formData.fullName) return;
  
  await sendOrderConfirmationEmail({
    toEmail: formData.email,
    toName: formData.fullName,
    orderId: orderId,
    matchDetails: match ? `${match.team1} vs ${match.team2} - ${match.stage}` : '',
    venue: match ? `${match.venue}, ${match.city}` : '',
    matchDate: match ? format(new Date(match.date), 'EEEE, MMMM d, yyyy') : '',
    packageName: packageData?.name,
    paymentMethod: selectedMethod?.name || paymentMethod || 'Unknown',
    totalAmount: totalAmount,
  });
};

// Call after showing success/pending:
if (step === 'success' || step === 'pending') {
  sendEmail();
}
```

### Step 9: Initialize EmailJS (Optional but Recommended)
Create `lib/emailjs-init.ts`:
```typescript
import emailjs from '@emailjs/browser';

export const initEmailJS = () => {
  if (typeof window !== 'undefined') {
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!);
  }
};
```

Call this in your app initialization or `useEffect` in your main component.

### EmailJS Advantages:
✅ **No backend required** - Works entirely from frontend  
✅ **Free tier**: 200 emails/month  
✅ **Easy setup** - Connect your email in minutes  
✅ **No server maintenance**  
✅ **Real-time email delivery**  
✅ **Custom templates** with variables  
✅ **Email tracking** available in dashboard  

### EmailJS Limitations:
- Free tier: 200 emails/month
- Requires public key (safe for frontend use)
- Limited customization compared to full SMTP

## Option 1: Using Gmail with SMTP (Free - Recommended for Development)

### Step 1: Create a Gmail Account
1. Create a new Gmail account (e.g., `fifawc2026.noreply@gmail.com`)
2. Enable "Less secure app access" or use an App Password

### Step 2: Generate App Password
1. Go to your Google Account settings
2. Security → 2-Step Verification → App passwords
3. Generate a password for "Mail"
4. Save this password securely

### Step 3: Configure SMTP in Your Application
Install Nodemailer in your Next.js app:

```bash
npm install nodemailer
npm install @types/nodemailer --save-dev
```

Create an API route: `app/api/send-email/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  const { to, subject, html, orderId } = await request.json();

  // Create transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER, // Your Gmail address
      pass: process.env.EMAIL_PASSWORD, // Your App Password
    },
  });

  try {
    const info = await transporter.sendMail({
      from: '"FIFA World Cup 2026" <noreply@fifawc2026.com>', // Display name
      to: to,
      subject: subject,
      html: html,
      replyTo: 'noreply@fifawc2026.com', // Replies go to noreply
    });

    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error) {
    return NextResponse.json({ success: false, error: error }, { status: 500 });
  }
}
```

### Step 4: Create .env.local File
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

---

## Option 2: Using SendGrid (Free Tier - 100 emails/day)

### Step 1: Sign Up for SendGrid
1. Go to https://sendgrid.com
2. Sign up for a free account (100 emails/day forever)

### Step 2: Create API Key
1. Go to Settings → API Keys
2. Create a new API key with "Mail Send" permissions
3. Save the key securely

### Step 3: Install SendGrid
```bash
npm install @sendgrid/mail
```

### Step 4: Create API Route
```typescript
import { NextRequest, NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export async function POST(request: NextRequest) {
  const { to, subject, html } = await request.json();

  const msg = {
    to: to,
    from: 'noreply@fifawc2026.com', // Verified sender
    subject: subject,
    html: html,
    replyTo: 'noreply@fifawc2026.com',
  };

  try {
    await sgMail.send(msg);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
```

### Step 5: Verify Sender Domain (Optional but Recommended)
1. Go to Settings → Sender Authentication
2. Authenticate your domain or use a single sender
3. For free tier, use "Single Sender Verification"

---

## Option 3: Using Mailgun (Free Tier - 5,000 emails/month)

### Step 1: Sign Up
1. Go to https://www.mailgun.com
2. Sign up for free account
3. Verify your email

### Step 2: Get API Credentials
1. Go to Sending → Domain Settings
2. Use the sandbox domain for testing (free)
3. Copy your API key

### Step 3: Install Mailgun
```bash
npm install mailgun.js form-data
```

### Step 4: Create API Route
```typescript
import { NextRequest, NextResponse } from 'next/server';
import formData from 'form-data';
import Mailgun from 'mailgun.js';

const mailgun = new Mailgun(formData);
const mg = mailgun.client({
  username: 'api',
  key: process.env.MAILGUN_API_KEY!,
});

export async function POST(request: NextRequest) {
  const { to, subject, html } = await request.json();

  try {
    const messageData = {
      from: 'FIFA World Cup 2026 <noreply@your-sandbox-domain.mailgun.org>',
      to: to,
      subject: subject,
      html: html,
    };

    const response = await mg.messages.create(
      process.env.MAILGUN_DOMAIN!,
      messageData
    );

    return NextResponse.json({ success: true, id: response.id });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
```

---

## Option 4: Using Resend (Free Tier - 3,000 emails/month)

### Step 1: Sign Up
1. Go to https://resend.com
2. Sign up for free account

### Step 2: Get API Key
1. Go to API Keys section
2. Create a new API key
3. Save it securely

### Step 3: Install Resend
```bash
npm install resend
```

### Step 4: Create API Route
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  const { to, subject, html } = await request.json();

  try {
    const data = await resend.emails.send({
      from: 'FIFA World Cup 2026 <noreply@fifawc2026.com>',
      to: [to],
      subject: subject,
      html: html,
      replyTo: 'noreply@fifawc2026.com',
    });

    return NextResponse.json({ success: true, id: data.id });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
```

---

## Integrating with Your Payment Form

Update your `PaymentForm.tsx` to actually send emails:

```typescript
const sendConfirmationEmail = async () => {
  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: formData.email,
        subject: `Order Confirmation - ${orderId}`,
        html: generateEmailHTML(formData, match, packageData, totalAmount, paymentMethod, orderId),
        orderId: orderId,
      }),
    });

    const result = await response.json();
    if (result.success) {
      console.log('Email sent successfully');
    }
  } catch (error) {
    console.error('Failed to send email:', error);
  }
};

// Call after payment success
if (step === 'success' || step === 'pending') {
  sendConfirmationEmail();
}
```

---

## Recommendations

1. **For Development/Testing**: Use Gmail SMTP (Option 1) - Easy setup, no limits for testing
2. **For Production (Low Volume)**: Use Resend (Option 4) - Best developer experience
3. **For Production (Medium Volume)**: Use SendGrid (Option 2) - Most reliable
4. **For Production (High Volume)**: Use Mailgun (Option 3) - Most scalable

## Security Notes

- Never commit API keys or passwords to git
- Always use environment variables
- Use `.env.local` for local development (already in .gitignore)
- For production, set environment variables in your hosting platform

## Testing

You can test email sending by creating a test API route or using a service like Mailtrap.io (free) for email testing in development.

---

**Note**: The email confirmation shown in the UI is currently just a visual simulation. To actually send emails, integrate one of the above services.
