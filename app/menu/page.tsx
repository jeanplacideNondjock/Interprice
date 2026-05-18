import Link from "next/link";
import Image from "next/image";
import { menu } from "../../lib/menu";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-amber-50">
      <section className="bg-white shadow-sm py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-amber-800">Notre menu</h1>
              <p className="text-gray-600 mt-3 max-w-2xl">
                Cliquez sur un plat pour voir ses détails et simuler une commande en frontend.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-amber-600 px-6 py-3 text-amber-700 hover:bg-amber-50 transition"
            >
              Retour à l’accueil
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menu.map((dish) => (
            <Link
              key={dish.slug}
              href={`/menu/${dish.slug}`}
              className="group block overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-semibold text-gray-800">{dish.name}</h2>
                <p className="mt-3 text-gray-500">{dish.description}</p>
                <div className="mt-5 flex items-center justify-between text-sm font-semibold text-amber-700">
                  <span>{dish.price}</span>
                  <span className="text-amber-600">Voir le plat →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

