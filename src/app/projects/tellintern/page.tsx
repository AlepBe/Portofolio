import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import TellInternCaseStudy from "@/components/TellInternCaseStudy";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TELLINTERN Case Study — Alif Salsabil Salam",
  description:
    "Detailed case study of TELLINTERN, an internship attendance management platform powered by Next.js, TypeScript, Supabase, GPS radius validation, QR Code check-in, and Python face recognition API.",
};

export default function TellInternCaseStudyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#071A2D] text-[#F4F7FC]">
      <Navbar />
      <TellInternCaseStudy />
      <Footer />
    </div>
  );
}
