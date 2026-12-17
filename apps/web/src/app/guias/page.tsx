import type { Metadata } from "next";
import Link from "next/link";
import { BackButton } from "@/components/BackButton";
import { ROOM_GUIDES, STUDY_GUIDES } from "@/features/guides/guides";
import { GuideLibrary } from "@/features/guides/GuideLibrary";

export const metadata: Metadata = {
  title: "Guías de la sala de Alem y de estudio",
  description: "Horarios y cierres de la sala Manuel Gil, diferencias con Palihue, plano de mesas y guías para preparar finales y organizar el estudio en la UNS.",
  alternates: { canonical: "/guias" },
};

export default function GuidesIndexPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 pb-24 pt-7 text-sm leading-relaxed text-main sm:pt-10">
      <BackButton fallbackHref="/" />
      <h1 className="text-3xl font-bold tracking-tight">Guías de la sala y de estudio</h1>
      <p className="text-muted">
        Lo que conviene saber antes de ir a la sala de Alem, y ejemplos para organizar la cursada y los finales.
      </p>

      <section aria-labelledby="room-guides">
        <h2 id="room-guides" className="text-xl font-bold">La sala de Alem</h2>
        <ul className="mt-3 divide-y divide-[var(--border)] border-y border-app">
          {ROOM_GUIDES.map((guide) => (
            <li key={guide.slug} className="py-4">
              <h3 className="text-base font-semibold">
                <Link href={`/guias/${guide.slug}`} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">{guide.title}</Link>
              </h3>
              <p className="max-w-prose text-muted">{guide.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <h2 className="pt-4 text-xl font-bold">Para organizar el estudio</h2>
      <GuideLibrary guides={STUDY_GUIDES.map(({ slug, title, description, readingMinutes }) => ({ slug, title, description, readingMinutes }))} />

      <p className="text-muted">
        <Link href="/proyecto#contenido" className="font-semibold text-primary underline underline-offset-2">Cómo se prepara este material y cómo pedir una corrección</Link>.
      </p>

      <p className="text-muted">
        ¿Querés saber cómo funciona el mapa de la sala?{" "}
        <Link href="/como-usar" className="font-semibold text-primary underline underline-offset-2">
          Cómo usar Sala de Estudio
        </Link>
        .
      </p>
    </main>
  );
}
