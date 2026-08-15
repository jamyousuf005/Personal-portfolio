import fs from "fs";
import path from "path";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import ResumeButton from "@/components/ResumeButton";
import { getPinnedProjects } from "@/lib/github";

export const revalidate = 3600; // Cache and revalidate GitHub data every hour

export default async function Home() {
  const pinnedProjects = await getPinnedProjects("jamyousuf005");

  // Server-side: Read image sequence
  const sequenceDir = path.join(process.cwd(), "public/sequence");
  let headerImages: string[] = [];

  try {
    const files = fs.readdirSync(sequenceDir);
    // Sort files naturally (frame_0, frame_1, ... frame_10)
    headerImages = files
      .filter((file) => file.endsWith(".webp"))
      .sort((a, b) => {
        const numA = parseInt(a.match(/(\d+)/)?.[0] || "0");
        const numB = parseInt(b.match(/(\d+)/)?.[0] || "0");
        return numA - numB;
      })
      .map((file) => `/sequence/${file}`);
  } catch (error) {
    console.error("Error reading sequence directory:", error);
  }

  return (
    <main className="bg-transparent min-h-screen">
      <Navbar />

      {/* Hero Section with ScrollyCanvas and Overlay */}
      <HeroSection imageUrls={headerImages} />

      <Skills />

      {/* Projects Section (After scroll) */}
      <Projects projects={pinnedProjects} />

      {/* Experience Section */}
      <Experience />

      {/* Achievements Section */}
      <Achievements />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Floating Elements */}
      <ResumeButton />
    </main>
  );
}
