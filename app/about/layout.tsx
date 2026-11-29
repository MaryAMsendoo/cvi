import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "About",
  description:
    "Citizens Voices International is a nonprofit in Makurdi, Benue State, removing the barriers that keep young Nigerians from skills, opportunities and a voice in governance.",
};

export default function AboutLayout({ children }: LayoutProps<"/about">) {
  return children;
}
