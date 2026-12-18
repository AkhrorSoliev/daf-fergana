import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "O'qituvchilarimiz",
  description:
    "Tajribali ustozlar jamoasi. O'qituvchilarimiz bilan tanishing.",
  alternates: { canonical: "/oqituvchilar" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children as React.ReactNode;
}

