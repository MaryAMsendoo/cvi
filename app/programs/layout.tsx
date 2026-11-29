import type { Metadata } from "next";

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Programmes",
  description:
    "CVI's fellowships and youth programmes build skills, civic leadership and political participation among young people in Nigeria's Middle Belt.",
};

export default function ProgramsLayout({ children }: LayoutProps<"/programs">) {
  return children;
}
