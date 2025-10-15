"use client";
import Script from "next/script";
import { useState } from "react";

export default function PaymentPage() {
  const [snapLoaded, setSnapLoaded] = useState(false);

  const handlePay = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/v1/subscriptions", {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization:
          "Bearer 4|Nk9vBVg3oDwKnUSCOVGjX36s8aySOVW7A0YnXFH5ab19c603",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        plan: "BASIC",
        billing_cycle: "monthly",
        payment_method: "card",
      }),
    });
    const resData = await res.json();

    if (window.snap && resData.data.token) {
      window.snap.embed(resData.data.token, {
        embedId: "snap-container",
      });
    }
  };

  return (
    <>
      <Script
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
        onLoad={(e: Event) => setSnapLoaded(true)}
      />
      <div className="flex flex-col items-center justify-center min-h-screen space-y-6">
        <h1 className="text-2xl font-bold">Midtrans Snap Embed Demo</h1>
        <button
          onClick={handlePay}
          disabled={!snapLoaded}
          className="px-4 py-2 bg-green-600 text-white rounded cursor-pointer"
        >
          {snapLoaded ? "Bayar Sekarang" : "Loading Snap..."}
        </button>
        <div
          id="snap-container"
          className="w-full max-w-lg border border-slate-300 rounded"
        />
      </div>
    </>
  );
}
