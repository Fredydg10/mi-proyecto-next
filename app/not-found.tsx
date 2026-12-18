import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ padding: "40px", textAlign: "center" }}>
      <h1>404 - Página no encontrada</h1>
      <p>Lo siento, la página que buscas no existe.</p>
      <Link href="/">Volver al inicio</Link>
    </main>
  );
}
