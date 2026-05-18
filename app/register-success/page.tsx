import { Suspense } from "react";
import ClientRegisterSuccess from "./ClientRegisterSuccess";

export const dynamic = "force-dynamic";

export default function RegisterSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Chargement...</div>}>
      <ClientRegisterSuccess />
    </Suspense>
  );
}
