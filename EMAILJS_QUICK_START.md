# EmailJS Quick Start Guide

## Step-by-Step Setup (5 Minutes)

### 1. Create EmailJS Account
1. Go to **https://www.emailjs.com**
2. Click **"Sign Up"** (it's free!)
3. Free tier: **200 emails/month** - Perfect for testing and small projects

### 2. Connect Your Email (Gmail Example)
1. Log in to EmailJS dashboard
2. Go to **"Email Services"** (left sidebar)
3. Click **"Add New Service"**
4. Select **"Gmail"**
5. Click **"Connect Account"**
6. Choose your Gmail account or create one
7. Authorize EmailJS
8. ✅ **Service ID** will be created (e.g., `service_abc123`)

### 3. Create Email Template
1. Go to **"Email Templates"** (left sidebar)
2. Click **"Create New Template"**
3. Fill in:

**Template Settings:**
- **Template Name**: `Order Confirmation`
- **Subject**: `Order Confirmation - {{order_id}}`

**Content** (Use HTML tab):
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
      
      <p>Thank you for your purchase! Your order is pending confirmation.</p>
      
      <div class="order-box">
        <h3>Order ID: {{order_id}}</h3>
        <p><strong>Date:</strong> {{order_date}}</p>
        <p><strong>Match:</strong> {{match_details}}</p>
        <p><strong>Venue:</strong> {{venue}}</p>
        <p><strong>Payment Method:</strong> {{payment_method}}</p>
        <p><strong>Total Amount:</strong> ${{total_amount}} USD</p>
      </div>
      
      <p><strong>Status:</strong> Transaction Pending</p>
      <p>You will receive your tickets via email once payment is confirmed.</p>
    </div>
  </div>
</body>
</html>
```

4. Click **"Save"**
5. ✅ **Template ID** will be created (e.g., `template_xyz789`)

### 4. Get Your Public Key
1. Go to **"Account"** → **"General"** (top right)
2. Scroll down to **"API Keys"**
3. Copy your **Public Key** (e.g., `abcdefghijklmnop`)

### 5. Install EmailJS in Your Project
```bash
npm install @emailjs/browser
```

### 6. Add Environment Variables
Create or edit `.env.local` in your project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=abcdefghijklmnop
```

**Important**: Replace with your actual IDs from EmailJS dashboard!

### 7. Test Your Setup
The email functionality is already integrated in your PaymentForm component. After a successful payment, it will automatically send an email using EmailJS.

### 8. Verify It Works
1. Complete a test purchase on your website
2. Check the email inbox you connected to EmailJS
3. You should receive the order confirmation email!

---

## Troubleshooting

### Email Not Received?
1. ✅ Check your EmailJS dashboard → **"Logs"** to see if email was sent
2. ✅ Verify all environment variables are correct
3. ✅ Check spam/junk folder
4. ✅ Make sure you haven't exceeded 200 emails/month limit

### Variables Not Working?
- Make sure variable names in template match exactly (case-sensitive)
- Use `{{variable_name}}` format in template
- Check that you're passing all required variables in `lib/emailjs.ts`

### Still Having Issues?
1. Check browser console for errors
2. Verify EmailJS credentials in `.env.local`
3. Test in EmailJS dashboard using "Test" button on template

---

## What Happens Now?

✅ When a customer completes a purchase:
1. Payment is processed
2. Order ID is generated
3. Email is automatically sent via EmailJS
4. Customer receives confirmation email in their inbox
5. Email confirmation UI is also shown

**No backend server needed!** EmailJS handles everything from your frontend.

---

## Need More Emails?

- **Free tier**: 200 emails/month (perfect for testing)
- **Paid plans**: Start at $15/month for 1,000 emails
- Upgrade anytime from EmailJS dashboard if you need more
