// // app/checkout/page.js
// "use client";

// import { loadStripe } from "@stripe/stripe-js";
// import { Elements } from "@stripe/react-stripe-js";
// import CheckoutForm from "@/components/CheckoutForm";

// const stripePromise = loadStripe(
//   process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
// );

// export default function CheckoutPage() {
//   return (
//     <div className="max-w-xl mx-auto mt-10 p-6 border rounded shadow">
//       <h1 className="text-2xl font-bold mb-4">Checkout</h1>
//       <Elements stripe={stripePromise}>
//         <CheckoutForm />
//       </Elements>
//     </div>
//   );
// }
