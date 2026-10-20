import Link from 'next/link';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-28 pb-20 bg-[#F8FAFC]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="bg-white rounded-3xl p-6 sm:p-12 shadow-resting border border-black/5 text-ink space-y-5">
            <p className="text-sm font-bold text-brand">404</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Bu sayfa yolda kalmış.</h1>
            <p className="text-ink-soft leading-relaxed">Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              <li>
                <Link href="/" className="text-brand underline">
                  Ana sayfa
                </Link>
              </li>
              <li>
                <Link href="/indir" className="text-brand underline">
                  Uygulamayı indir
                </Link>
              </li>
              <li>
                <Link href="/destek" className="text-brand underline">
                  Destek
                </Link>
              </li>
              <li>
                <Link href="/hesap-silme" className="text-brand underline">
                  Hesap silme
                </Link>
              </li>
            </ul>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
