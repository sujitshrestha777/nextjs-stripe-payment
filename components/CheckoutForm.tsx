// "use client";

// import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
// import type { StripeCardElement, PaymentIntentResult } from "@stripe/stripe-js";
// import { useState } from "react";

// export default function CheckoutForm() {
//   const stripe = useStripe();
//   const elements = useElements();
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     if (!stripe || !elements) {
//       setError("Stripe has not loaded yet.");
//       setLoading(false);
//       return;
//     }

//     const res = await fetch("/api/create-payment-intent", {
//       method: "POST",
//     });

//     const { clientSecret }: { clientSecret: string } = await res.json();

//     const cardElement = elements.getElement(CardElement);
//     if (!cardElement) {
//       setError("Card element not found");
//       setLoading(false);
//       return;
//     }

//     const result: PaymentIntentResult = await stripe.confirmCardPayment(
//       clientSecret,
//       {
//         payment_method: {
//           card: cardElement as StripeCardElement,
//         },
//       }
//     );

//     if (result.error) {
//       setError(result.error.message ?? "Unknown error occurred");
//     } else if (result.paymentIntent?.status === "succeeded") {
//       alert("✅ Payment successful!");
//     }

//     setLoading(false);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <CardElement />
//       <button
//         type="submit"
//         disabled={!stripe || loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
//       >
//         {loading ? "Processing…" : "Pay Now"}
//       </button>
//       {error && <p className="text-red-500">{error}</p>}
//     </form>
//   );
// }
