"use client";

import { FormEvent, useState } from "react";

type DishForOrder = {
  name: string;
  price: string;
};

type Props = {
  dish: DishForOrder;
};

export default function OrderForm({ dish }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");

  const priceValue = Number(dish.price.replace(/\D/g, "")) || 0;
  const total = quantity * priceValue;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOrderId(`CMD-${Math.floor(100000 + Math.random() * 900000)}`);
    setSubmitted(true);
  };

  return (
    <div className="mt-10 rounded-3xl border border-amber-200 bg-white p-8 shadow-sm">
      <h3 className="text-2xl font-semibold text-gray-800">Simulez votre commande</h3>
      <p className="text-gray-500 mt-2">Cette commande est entièrement frontend : aucun paiement ni backend n’est utilisé.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Quantité</span>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value) || 1)}
              className="mt-2 w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-amber-500 focus:outline-none"
            />
          </label>

          <label className="block sm:col-span-2">
            <span className="text-sm font-medium text-gray-700">Remarque</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Exemple : sans oignons, bien cuit..."
              className="mt-2 min-h-[120px] w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-amber-500 focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-500">Total simulé</p>
            <p className="text-2xl font-semibold text-amber-700">{total.toLocaleString()} XAF</p>
          </div>

          <button
            type="submit"
            className="rounded-2xl bg-amber-600 px-6 py-3 text-white font-semibold hover:bg-amber-700 transition"
          >
            Commander
          </button>
        </div>
      </form>

      {submitted && (
        <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-6 text-gray-700">
          <h4 className="text-xl font-semibold text-amber-800">Commande simulée</h4>
          <p className="mt-3">Votre commande <strong>{orderId}</strong> a bien été créée en simulation.</p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>Plat : <strong>{dish.name}</strong></li>
            <li>Quantité : <strong>{quantity}</strong></li>
            <li>Total : <strong>{total.toLocaleString()} XAF</strong></li>
            <li>Remarque : {note || "Aucune remarque"}</li>
          </ul>
          <p className="mt-4 text-sm text-gray-500">Ceci est une simulation frontend uniquement, sans transaction réelle.</p>
        </div>
      )}
    </div>
  );
}
