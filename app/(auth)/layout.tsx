export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold text-amber-700">🍽️ Le Gourmet</h1>
        <p className="text-gray-500 text-sm mt-1">Restaurant & Réservations</p>
      </div>
      {children}
    </div>
  );
}