"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";
import Link from "next/link";

export default function ClientRegisterSuccess() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const name = searchParams.get("name") || "Client";
  const email = searchParams.get("email") || "";
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    if (!email || !publicKey || !serviceId || !templateId) {
      return;
    }

    emailjs
      .send(
        serviceId,
        templateId,
        {
          to_name: name,
          to_email: email,
          restaurant_name: "Le Gourmet",
          message: "Bienvenue ! Votre compte a été créé avec succès. Nous sommes ravis de vous accueillir.",
        },
        publicKey
      )
      .then(() => setEmailSent(true))
      .catch((err) => console.error("EmailJS error:", err));
  }, [email, name]);

  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Inscription réussie ! 🎉</h1>
        <p className="text-gray-500 mb-2">
          Bienvenue chez <span className="text-amber-600 font-semibold">Le Gourmet</span>, <span className="font-semibold text-gray-700">{name}</span> !
        </p>

        {emailSent && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 my-4 text-sm">
            ✉️ Un email de bienvenue a été envoyé à <strong>{email}</strong>
          </div>
        )}

        <p className="text-gray-400 text-sm mb-8">Votre compte est prêt. Réservez votre table et profitez de nos plats.</p>

        <div className="flex flex-col gap-3">
          <Link href="/dashboard" className="bg-amber-600 text-white font-semibold py-3 rounded-xl hover:bg-amber-700 transition">
            Accéder à mon espace
          </Link>
          <Link href="/" className="border border-amber-300 text-amber-700 font-medium py-3 rounded-xl hover:bg-amber-50 transition">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
