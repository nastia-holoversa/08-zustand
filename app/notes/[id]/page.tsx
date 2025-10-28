import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import NoteDetailsClient from "./NoteDetails.client";
import { notFound } from "next/navigation";
import axios from "axios";
import type { Note } from "@/types/note";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    const note = await fetchNoteById(id);

    const title = `${note.title} | NoteHub`;
    const description = note.content
      ? note.content.slice(0, 120) + "..."
      : "View detailed note information in NoteHub.";

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url: `https://07-routing-nextjs-three-gamma.vercel.app/notes/${id}`,
        images: [
          {
            url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
            width: 1200,
            height: 630,
            alt: `NoteHub note "${note.title}"`,
          },
        ],
        locale: "en_US",
        type: "article",
      },
    };
  } catch {
    return {
      title: "Note not found | NoteHub",
      description: "The note you are looking for does not exist in NoteHub.",
      openGraph: {
        title: "Note not found | NoteHub",
        description: "This note does not exist or was removed.",
        url: `https://07-routing-nextjs-three-gamma.vercel.app/notes/${id}`,
        images: [
          {
            url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
            width: 1200,
            height: 630,
            alt: "Note not found",
          },
        ],
        locale: "en_US",
        type: "website",
      },
    };
  }
}

export default async function NoteDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["note", id],
      queryFn: () => fetchNoteById(id),
    });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      notFound();
    }
    throw error;
  }

  const note = queryClient.getQueryData<Note>(["note", id]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient note={note} />
    </HydrationBoundary>
  );
}
