import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Ikeja Airport View",
  description: "Privacy policy regarding guest information and reservation handling.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
        Privacy Policy &amp; Data Protection
      </h1>

      <div className="space-y-6 text-sm text-stone-300 leading-relaxed bg-navy-900/60 p-6 sm:p-8 rounded-3xl border border-white/10">
        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">1. Information Collection</h2>
          <p>
            When you make a reservation or submit an enquiry on our website, we collect your name, phone number, email address, and travel dates strictly to process your stay and provide airport chauffeur logistics.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">2. Protection and Non-Disclosure</h2>
          <p>
            We strictly protect your personal information and never sell, rent, or distribute guest contact data to third-party marketing companies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-white text-base">3. Contact Us</h2>
          <p>
            For any data privacy inquiries, you can reach our compliance team at <span className="text-white">privacy@ikejaairportview.com</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
