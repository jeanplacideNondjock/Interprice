import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findDishBySlug } from "../../../lib/menu";
import OrderForm from "./OrderForm";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DishPage({ params }: Props) {
  const { slug } = await params;
  const dish = findDishBySlug(slug);

  if (!dish) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-amber-50">
      <section className="bg-white shadow-sm py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-amber-800">{dish.name}</h1>
              <p className="mt-3 text-gray-600 max-w-2xl">{dish.details}</p>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center rounded-full border border-amber-600 px-6 py-3 text-amber-700 hover:bg-amber-50 transition"
            >
              Retour au menu
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="relative h-80 w-full">
            <Image src={dish.image} alt={dish.alt} fill className="object-cover" unoptimized />
          </div>
          <div className="p-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">{dish.price}</span>
              <span className="text-gray-500">Ingrédients : {dish.ingredients.join(", ")}</span>
            </div>
            <div className="mt-8 space-y-4 text-gray-600">
              <p>{dish.description}</p>
              <p>{dish.details}</p>
            </div>
          </div>
        </div>

        <OrderForm dish={{ name: dish.name, price: dish.price }} />
      </section>
    </main>
  );
}

