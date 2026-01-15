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
  // Ensure we're in the browser
  if (typeof window === 'undefined') {
    console.warn('EmailJS can only be used in the browser');
    return { success: false, error: 'Server-side execution not supported' };
  }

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
