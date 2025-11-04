import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripeServerSide';
import { z } from 'zod';

const confirmPaymentSchema = z.object({
  paymentIntentId: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { paymentIntentId } = confirmPaymentSchema.parse(body);

    // Retrieve payment intent to get latest status
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status === 'succeeded') {
      // Update booking status in database
      const bookingId = paymentIntent.metadata.bookingId;
      
      // TODO: Update booking status to 'confirmed'
      // await updateBookingStatus(bookingId, 'confirmed');

      return NextResponse.json({
        success: true,
        status: paymentIntent.status,
        bookingId,
      });
    }

    return NextResponse.json({
      success: false,
      status: paymentIntent.status,
      message: 'Payment not completed',
    });

  } catch (error) {
    console.error('Payment confirmation failed:', error);
    return NextResponse.json(
      { error: 'Failed to confirm payment' },
      { status: 500 }
    );
  }
}