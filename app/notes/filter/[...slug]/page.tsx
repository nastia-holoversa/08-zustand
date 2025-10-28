import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";
import type { NoteTag } from "@/types/note";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug?.[0];

  const allowedTags: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];
  const isNoteTag = (value: unknown): value is NoteTag =>
    typeof value === "string" && allowedTags.includes(value as NoteTag);

  const validTag = tag && tag.toLowerCase() !== "all" && isNoteTag(tag) ? tag : "All";

  const title =
    validTag === "All"
      ? "All Notes | NoteHub"
      : `${validTag} Notes | NoteHub`;

  const description =
    validTag === "All"
      ? "Browse all your notes organized by categories and tags in NoteHub."
      : `View all your ${validTag.toLowerCase()} notes and stay organized with NoteHub.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url:
        validTag === "All"
          ? "https://07-routing-nextjs-three-gamma.vercel.app/notes/filter/all"
          : `https://07-routing-nextjs-three-gamma.vercel.app/notes/filter/${validTag.toLowerCase()}`,
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: `NoteHub ${validTag} notes`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
  };
}

export default async function NotesFilterPage({ params }: Props) {
  const { slug } = await params;
  const tag = slug?.[0];

  const queryClient = new QueryClient();

  const allowedTags: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];
  const isNoteTag = (value: unknown): value is NoteTag =>
    typeof value === "string" && allowedTags.includes(value as NoteTag);

  const queryParams =
    tag && tag.toLowerCase() !== "all" && isNoteTag(tag)
      ? { tag, page: 1, perPage: 12 }
      : { page: 1, perPage: 12 };

  try {
    await queryClient.prefetchQuery({
      queryKey: ["notes", queryParams],
      queryFn: () => fetchNotes(queryParams),
    });
    console.log("Prefetch success");
  } catch (error) {
    console.error("Prefetch error:", error);
  }

  const validTag = tag && tag.toLowerCase() !== "all" && isNoteTag(tag) ? tag : undefined;

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={validTag} />
    </HydrationBoundary>
  );
}
