// app/payment/cancel/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  XCircleIcon,
  RefreshCwIcon,
  ArrowLeftIcon,
  HelpCircleIcon,
} from "lucide-react";

export default function PaymentCancelPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [showHelp, setShowHelp] = useState(false);

  const bookingId = searchParams.get("booking_id");
  const reason = searchParams.get("reason") || "user_cancelled";

  useEffect(() => {
    // Optional: Log cancellation for analytics
    if (bookingId) {
      console.log("Payment cancelled for booking:", bookingId);
      // You might want to update the booking status here
    }
  }, [bookingId]);

  const handleRetryPayment = () => {
    if (bookingId) {
      router.push(`/booking/checkout?booking_id=${bookingId}`);
    } else {
      router.push("/booking");
    }
  };

  const handleBackToBooking = () => {
    if (bookingId) {
      router.push(`/booking/${bookingId}`);
    } else {
      router.push("/booking");
    }
  };

  const handleBackToHome = () => {
    router.push("/");
  };

  const handleContactSupport = () => {
    // You can implement this based on your support system
    window.open("mailto:support@yourdomain.com", "_blank");
  };

  const getCancellationMessage = () => {
    switch (reason) {
      case "payment_failed":
        return {
          title: "Payment Failed",
          message:
            "Your payment could not be processed. Please check your payment details and try again.",
          suggestion:
            "Common issues include insufficient funds, expired cards, or incorrect billing information.",
        };
      case "user_cancelled":
        return {
          title: "Payment Cancelled",
          message:
            "You cancelled the payment process. Your booking is still pending.",
          suggestion:
            "You can complete the payment anytime to confirm your booking.",
        };
      case "session_expired":
        return {
          title: "Session Expired",
          message: "Your payment session has expired for security reasons.",
          suggestion: "Please start the payment process again.",
        };
      default:
        return {
          title: "Payment Not Completed",
          message: "The payment process was not completed successfully.",
          suggestion:
            "Please try again or contact support if the issue persists.",
        };
    }
  };

  const { title, message, suggestion } = getCancellationMessage();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Cancel Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircleIcon className="w-8 h-8 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
            <p className="text-gray-600 mb-4">{message}</p>

            {bookingId && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-4">
                <p className="text-yellow-800">
                  <strong>Booking ID:</strong> {bookingId}
                </p>
                <p className="text-yellow-700 text-sm mt-1">
                  Your booking is still reserved and pending payment
                </p>
              </div>
            )}

            <p className="text-sm text-gray-500">{suggestion}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            What would you like to do?
          </h2>
          <div className="space-y-3">
            <button
              onClick={handleRetryPayment}
              className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <RefreshCwIcon className="w-5 h-5 mr-2" />
              Try Payment Again
            </button>

            <button
              onClick={handleBackToBooking}
              className="w-full flex items-center justify-center px-6 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              Back to Booking Details
            </button>

            <button
              onClick={handleBackToHome}
              className="w-full flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <button
            onClick={() => setShowHelp(!showHelp)}
            className="w-full flex items-center justify-between text-left"
          >
            <div className="flex items-center">
              <HelpCircleIcon className="w-5 h-5 mr-2 text-blue-600" />
              <span className="font-semibold">Need Help?</span>
            </div>
            <span className="text-gray-400">{showHelp ? "−" : "+"}</span>
          </button>

          {showHelp && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Common Payment Issues
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Check if your card has sufficient funds</li>
                    <li>• Verify your card details are correct</li>
                    <li>• Ensure your billing address matches</li>
                    <li>• Try using a different payment method</li>
                    <li>• Check if your card supports online payments</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Security Information
                  </h4>
                  <p className="text-sm text-gray-600">
                    Your payment information is securely processed by Stripe. We
                    never store your card details on our servers.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Booking Policy
                  </h4>
                  <p className="text-sm text-gray-600">
                    Your booking slot is held for 30 minutes. After this time,
                    it may be released to other customers.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={handleContactSupport}
                  className="w-full bg-blue-100 text-blue-700 py-2 px-4 rounded-md hover:bg-blue-200 transition-colors"
                >
                  Contact Support Team
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Important Notes */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">Important Notes</h3>
          <ul className="text-blue-800 space-y-1 text-sm">
            <li>• No charges have been made to your payment method</li>
            <li>• Your booking slot is temporarily reserved</li>
            <li>• You can complete payment anytime within 30 minutes</li>
            <li>• All payments are processed securely through Stripe</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
