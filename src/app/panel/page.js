import { Suspense } from "react";
import { auth } from "../../auth.js";
import { redirect } from "next/navigation";

async function PanelContent() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main>
      <h1>Panel użytkownika</h1>
      <p>Zalogowano jako: {session.user.email}</p>
      <p> Rola: {session.user.rola} </p>
    </main>
  );
}

export default function PanelPage() {
  return (
    <Suspense fallback={<p>Ładowanie panelu...</p>}>
      <PanelContent />
    </Suspense>
  );
}