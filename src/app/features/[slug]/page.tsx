import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  FEATURES_DATA,
  getFeatureBySlug,
} from "@/src/features/landing/data/featuresData";
import { Navbar, Footer } from "@/src/features/landing/components";
import { FeatureDetailView } from "@/src/features/landing/components/FeatureDetailView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FEATURES_DATA.map((feature) => ({
    slug: feature.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);

  if (!feature) {
    return {
      title: "Feature Not Found - Wyrefy",
    };
  }

  return {
    title: `${feature.title} - Wyrefy`,
    description: feature.simpleExplanation,
    alternates: {
      canonical: `https://wyrefy.io/features/${feature.slug}`,
    },
  };
}

export default async function FeatureDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);

  if (!feature) {
    notFound();
  }

  return (
    <div className="min-h-screen relative bg-white text-slate-900 antialiased flex flex-col">
      {/* Top Navigation */}
      <div className="w-full sticky top-0 z-50">
        <Navbar />
      </div>

      {/* Main Content with details and side UI */}
      <main className="flex-1 w-full">
        <FeatureDetailView feature={feature} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
