import type { Metadata } from "next";
import { profile } from "./portfolio";

/* Judul, deskripsi, dan kartu preview saat link halaman dibagikan. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: "id_ID",
      siteName: `Portofolio ${profile.nickname}`,
      images: [
        {
          url: "/preview.png",
          width: 1200,
          height: 630,
          alt: `${profile.name}, ${profile.role}`,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
