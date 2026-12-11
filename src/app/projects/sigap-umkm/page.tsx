import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import SigapCaseStudy from "@/components/SigapCaseStudy";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SIGAP UMKM Case Study — Alif Salsabil Salam",
  description:
    "Detailed case study of SIGAP UMKM, a digital financial ecosystem for UMKM featuring digital bookkeeping, alternative credit scoring, financial literacy, and a financing marketplace.",
};

export default function SigapCaseStudyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#08172B] text-[#F4F7FC]">
      <Navbar />
      <SigapCaseStudy />
      <Footer />
    </div>
  );
}
