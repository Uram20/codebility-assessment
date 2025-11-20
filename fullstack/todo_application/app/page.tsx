import { auth } from "@/auth";
import { redirect } from "next/navigation";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";

export const runtime = "nodejs";

export default async function Home() {
  const session = await auth();

  if (session) {
    redirect("/todos");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 font-sans">
      <main className="flex flex-col items-center justify-center py-16 px-4 sm:px-8">
        <HeroSection />
        <FeaturesSection />
      </main>
    </div>
  );
}
