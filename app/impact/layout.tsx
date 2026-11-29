import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Impact",
  description:
    "The results of Citizens Voices International's work: fellowship participants, staff and volunteers, and the projects in our portfolio.",
};

export default function ImpactLayout({ children }: LayoutProps<"/impact">) {
  return children;
}
