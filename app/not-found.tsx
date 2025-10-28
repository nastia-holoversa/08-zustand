import type { Metadata } from "next";
import css from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404 — Page not found | NoteHub",
  description:
    "Sorry, the page you are looking for does not exist. Return to NoteHub and continue managing your notes easily.",
  openGraph: {
    title: "404 — Page not found | NoteHub",
    description:
      "This page does not exist. Visit NoteHub to create and organize your notes with ease.",
    url: "https://07-routing-nextjs-three-gamma.vercel.app/not-found",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub 404 Page Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function NotFound() {
  return (
    <main className={css.container}>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </main>
  );
}

