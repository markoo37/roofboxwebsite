import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { FeaturedModel } from "@/components/FeaturedModel";
import { Footer } from "@/components/Footer";
import { resolveHero } from "@/components/heroes";
import { HowItWorks } from "@/components/HowItWorks";
import { ProductGrid } from "@/components/ProductGrid";
import { Testimonials } from "@/components/Testimonials";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ hero?: string | string[] }>;
}) {
  const { Nav, Hero, Intro } = resolveHero((await searchParams).hero);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        {Intro && <Intro />}
        <HowItWorks />
        <ProductGrid />
        <FeaturedModel />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
