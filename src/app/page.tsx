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
      <Navbar logo={content.media.logo} />
      <main id="main-content">
        <Hero content={content.hero} media={content.media} />
        <ProductJourney content={content.journey} media={content.media} />
        <Features content={content.features} media={content.media} />
        <FAQ content={content.faq} />
        <ContactSection content={content.contact} />
      </main>
      <Footer content={content.footer} logo={content.media.logo} />
    </>
  );
}
