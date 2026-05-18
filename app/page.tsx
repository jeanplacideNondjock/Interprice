"use client";

import Link from "next/link";
import Image from "next/image";
import { UserButton, useUser } from "@clerk/nextjs";
import { menu } from "../lib/menu";

export default function HomePage() {
  const { isSignedIn } = useUser();
  return (
    <main className="min-h-screen bg-amber-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-amber-700">🍽️ Le Gourmet</h1>
        <div className="flex gap-4 items-center">
          {!isSignedIn && (
            <>
              <Link href="/sign-in" className="text-amber-700 font-medium hover:underline">
                Connexion
              </Link>
              <Link
                href="/sign-up"
                className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition"
              >
                S'inscrire
              </Link>
            </>
          )}
          {isSignedIn && (
            <>
              <Link href="/dashboard" className="text-amber-700 font-medium hover:underline">
                Mon espace
              </Link>
              <UserButton />
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-4">
        <h2 className="text-5xl font-extrabold text-amber-800 mb-4">
          Une expérience culinaire unique
        </h2>
        <p className="text-lg text-gray-600 max-w-xl mb-8">
          Réservez votre table et savourez nos plats préparés avec les meilleurs ingrédients locaux.
        </p>
        <div className="flex gap-4">
          <Link
            href="/sign-up"
            className="bg-amber-600 text-white px-6 py-3 rounded-xl text-lg hover:bg-amber-700 transition"
          >
            Réserver une table
          </Link>
          <Link
            href="/menu"
            className="border border-amber-600 text-amber-700 px-6 py-3 rounded-xl text-lg hover:bg-amber-50 transition"
          >
            Voir le menu
          </Link>
        </div>
      </section>

      {/* Menu section */}
      <section id="menu" className="py-16 px-8 bg-white">
        <h3 className="text-3xl font-bold text-center text-amber-800 mb-10">Notre Menu</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {menu.map((item) => (
            <Link
              key={item.slug}
              href={`/menu/${item.slug}`}
              className="group block overflow-hidden rounded-xl border border-gray-200 shadow-sm transition hover:shadow-lg"
            >
              <div className="relative w-full h-52 sm:h-56">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="text-xl font-semibold text-gray-800">{item.name}</h4>
                <p className="text-amber-600 font-bold mt-2">{item.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm bg-amber-50">
        © 2026 Le Gourmet — Douala, Cameroun
      </footer>
    </main>
  );
}