import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ProductJourney } from '@/components/sections/ProductJourney';
import { Features } from '@/components/sections/Features';
import { FAQ } from '@/components/sections/FAQ';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/sections/Footer';
import { getSiteContent } from '@/lib/content';

export default async function HomePage() {
  const content = await getSiteContent();
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero content={content.hero} />
        <ProductJourney content={content.journey} />
        <Features content={content.features} />
        <FAQ content={content.faq} />
        <ContactSection content={content.contact} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
