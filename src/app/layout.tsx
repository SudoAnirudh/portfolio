import type { Metadata } from "next";
import { Archivo_Black, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";


const archivoBlack = Archivo_Black({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sudoanirudh.vercel.app"),
  title: "Anirudh S | AI/ML & Agentic Systems Engineer",
  description: "Building Autonomous Agentic Workflows, Production GenAI Backends (FastAPI & pgvector), and Edge Machine Learning Systems.",
  keywords: [
    "Anirudh S",
    "AI/ML Engineer",
    "Generative AI Engineer",
    "Agentic Workflows",
    "Autonomous Agents",
    "ReAct Architecture",
    "FastAPI",
    "pgvector",
    "Supabase",
    "Groq API",
    "NVIDIA NIM",
    "TensorFlow Lite",
    "PyTorch",
    "SudoAnirudh"
  ],
  authors: [{ name: "Anirudh S" }],
  creator: "Anirudh S",
  publisher: "Anirudh S",
  robots: "index, follow",
  alternates: {
    canonical: "https://sudoanirudh.vercel.app/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sudoanirudh.vercel.app/",
    siteName: "Anirudh S | AI/ML & Agentic Systems Engineer",
    title: "Anirudh S | AI/ML & Agentic Systems Engineer",
    description: "Explore production-grade AI systems, multi-agent frameworks, FastAPI backends, and edge ML applications built by Anirudh S.",
    images: [
      {
        url: "/profile_vector.jpg",
        width: 1200,
        height: 630,
        alt: "Anirudh S | AI/ML & Agentic Systems Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anirudh S | AI/ML & Agentic Systems Engineer",
    description: "Building Autonomous Agentic Workflows, Production GenAI Backends (FastAPI & pgvector), and Edge Machine Learning Systems.",
    images: ["/profile_vector.jpg"],
    creator: "@SudoAnirudh",
  },
  verification: {
    google: "9247cc91dc1d8725",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anirudh S",
  url: "https://sudoanirudh.vercel.app/",
  image: "https://sudoanirudh.vercel.app/profile_vector.jpg",
  jobTitle: "AI/ML Engineer | Generative AI & Agentic Systems",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Srinivas Institute Of Technology"
  },
  knowsAbout: [
    "Autonomous Agents",
    "Agentic Workflows",
    "ReAct Control Loops",
    "FastAPI",
    "pgvector",
    "Supabase",
    "Multi-Agent Systems",
    "Machine Learning",
    "Deep Learning",
    "TensorFlow Lite",
    "PyTorch",
    "Next.js"
  ],
  sameAs: [
    "https://github.com/SudoAnirudh",
    "https://linkedin.com/in/sudoanirudh"
  ],
  description: "AI/ML Engineer specializing in Autonomous Agentic Workflows, Production GenAI Backends (FastAPI & pgvector), and Edge Machine Learning Systems."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head />
      <body
        className={`${archivoBlack.variable} ${spaceGrotesk.variable} bg-[#F4F4EE] font-body text-zinc-900 overflow-x-hidden p-2 sm:p-4 md:p-6 lg:p-8`}
        suppressHydrationWarning
      >
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-50"></div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <div className="w-full max-w-7xl mx-auto">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
