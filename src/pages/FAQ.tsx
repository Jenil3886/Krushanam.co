import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const faqs = [
  {
    category: 'Orders & Shipping',
    question: 'How do I ensure the authenticity of the handloom?',
    answer: [
      'Every garment from Heritage Atelier arrives with a physically signed certificate from the master weaver and a unique QR code linked to the specific cooperative where it was crafted.',
      'We strictly adhere to the Handloom Mark scheme and provide a detailed breakdown of the thread count, dye origin, and weaving time for every saree and lehenga.',
    ],
    defaultOpen: true,
  },
  {
    category: 'Orders & Shipping',
    question: 'Do you offer global shipping and bespoke tailoring?',
    answer: [
      'We ship to over 50 countries via premium express couriers. For custom tailoring, we provide a virtual measurement service where our master tailors guide you through the process over a secure video link to ensure a couture-level fit.',
    ],
  },
  {
    category: 'Garment Care',
    question: 'How should I store and maintain heritage textiles?',
    answer: [
      'Natural silk and hand-spun cotton are living fibers. We recommend storing garments in the organic muslin bags provided with your order. Avoid plastic covers, as they trap moisture.',
      'To maintain zari work, refold your sarees every 3 months to prevent the metal threads from breaking at the creases. Always professional dry clean only.',
    ],
  },
  {
    category: 'Returns',
    question: 'What is your return policy for bespoke items?',
    answer: [
      'Due to the personalized nature of bespoke and made-to-order garments, we do not accept returns. However, we offer complimentary lifetime alterations to ensure your piece remains a perfect fit as time passes.',
    ],
  },
  {
    category: 'Bespoke Services',
    question: 'Can I request a custom design not seen in the catalog?',
    answer: [
      'Yes. Through our "Archival Request" program, you can collaborate with our design team to revive an old pattern or commission a completely unique weave. Please note these commissions typically require 4 to 6 months of artisanal labor.',
    ],
  },
];

const categories = ['All Topics', 'Orders & Shipping', 'Bespoke Services', 'Returns', 'Garment Care'];

const FAQ = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Topics');

  const filteredFaqs = useMemo(
    () =>
      faqs.filter((faq) => {
        const matchesCategory = activeCategory === 'All Topics' || faq.category === activeCategory;
        const normalizedQuery = query.toLowerCase().trim();
        const matchesQuery =
          normalizedQuery.length === 0 ||
          faq.question.toLowerCase().includes(normalizedQuery) ||
          faq.answer.some((paragraph) => paragraph.toLowerCase().includes(normalizedQuery));

        return matchesCategory && matchesQuery;
      }),
    [activeCategory, query],
  );

  return (
    <>
      <TopNavBar />
      <main className="min-h-screen">
        <section className="site-container relative pt-24 pb-16 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
            <div className="md:col-span-7">
              <span className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary mb-6 block">Assistance &amp; Support</span>
              <h1 className="font-headline text-[3.5rem] leading-[1.1] text-primary mb-8 max-w-2xl">Concierge &amp; Frequently Asked Questions</h1>
              <p className="font-body text-lg text-on-surface-variant max-w-xl leading-relaxed">
                Navigating the world of heritage textiles should be as seamless as the silk we weave. Explore our guide to services, shipping, and the bespoke experience.
              </p>
            </div>
            <div className="md:col-span-5 hidden md:block">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img className="w-full h-full object-cover grayscale-[20%] sepia-[10%] brightness-95" data-alt="Close-up of golden silk embroidery with intricate floral patterns under soft warm directional sunlight showing textile texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVJmGF2vozYaEx2WtU5W3rKJSgdAyCXzdSUmILmZH2Z90bpKn0CyH3_j7wFamouotbqJkJ3o7U8Yp2e9GzE9jRGyWXLJc20_L1y3V3UQYNivVpOzhKgZyBwD-9NgMf1w4u5VRuUnne2kVmabpqUjO1oKfML1ORTYpdvOF6trJjxvcVaF5CN2jny7i0Y5q8B2Ee4UHGh5c1omtItgM0mj0IhgXkuLtZ3O9QmdZNpSdNJ_GgaJzxzKLtM0TyRDN78nXmMwrXDenR5Q1o" />
                <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-low py-12 border-y border-outline-variant/10">
          <div className="site-container flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="relative w-full md:w-96">
              <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-outline-variant" data-icon="search">search</span>
              <input
                className="w-full bg-transparent border-0 border-b border-outline-variant/40 focus:border-primary focus:ring-0 font-label text-xs tracking-widest pl-8 pb-2"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="SEARCH TOPICS..."
                type="text"
                value={query}
              />
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              {categories.map((category) => (
                <button
                  className={`font-label text-[11px] uppercase tracking-widest transition-colors ${activeCategory === category ? 'text-primary border-b border-secondary pb-1' : 'text-stone-500 hover:text-primary'}`}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="site-container py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-4 space-y-12">
              <div className="space-y-6">
                <h2 className="font-headline text-2xl text-primary">Need Personal Assistance?</h2>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Our textile specialists are available for private consultations regarding drape, styling, and custom bridal requests.
                </p>
                <Link className="inline-block py-4 px-8 silk-gradient text-on-primary font-label text-[10px] tracking-[0.2em] uppercase rounded-sm hover:opacity-90 transition-opacity" to="/contact">
                  Book a Concierge Call
                </Link>
              </div>
              <div className="aspect-[3/4] bg-surface-container-high relative overflow-hidden group">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Artisan hands carefully inspecting a deep burgundy fabric with gold zari threads in a high-end atelier setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2Y1Ajza5jzW4hQrCDDESFFgUXqd2TNV06jJIMpNyfWIkn3hN-M7TYEUQ3Isa_UahbDc-RSmKXVhC3LQWDG1Jpw55cEA9swxXI2o774babSevVVsX2CEovPVbtp12kQ3auuwhLBij_QDtDNt-WTmsQiwC9NeTgbDDf9R3vPuoEwpWI928bNd3psYz1yiNuHhm0zycEyZn13MUbydjLsMHfD4tHj4w807wHyA4E6EUBZtoldZ8Inef51ICCuqzGm9ftp6BnOhSJ0TsU" />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-headline text-lg italic">"Textiles are the silent narrators of our history."</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-8 space-y-2">
              {filteredFaqs.map((faq) => (
                <details className="group border-b border-outline-variant/20 py-8" key={faq.question} open={faq.defaultOpen}>
                  <summary className="flex justify-between items-center cursor-pointer list-none">
                    <h3 className="font-headline text-xl text-primary pr-8 group-hover:text-secondary transition-colors duration-300">{faq.question}</h3>
                    <span className="material-symbols-outlined text-outline-variant transition-transform duration-500 group-open:rotate-180" data-icon="expand_more">expand_more</span>
                  </summary>
                  <div className="mt-6 font-body text-on-surface-variant leading-relaxed max-w-3xl space-y-4">
                    {faq.answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              ))}
              {filteredFaqs.length === 0 ? (
                <div className="py-12">
                  <p className="font-body text-on-surface-variant">No answers matched your search. Try a broader topic or contact our concierge team.</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>
        <section className="site-container py-24 bg-surface-container-high">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="font-headline text-3xl text-primary">Still Seeking Answers?</h2>
            <p className="font-body text-on-surface-variant">Our concierge team is available Monday through Saturday to provide tailored guidance on your journey with Heritage Atelier.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <div className="flex items-center gap-3 px-6 py-4 border border-outline-variant/30 bg-surface">
                <span className="material-symbols-outlined text-secondary" data-icon="mail">mail</span>
                <span className="font-label text-xs tracking-widest">ASSIST@HERITAGE.COM</span>
              </div>
              <div className="flex items-center gap-3 px-6 py-4 border border-outline-variant/30 bg-surface">
                <span className="material-symbols-outlined text-secondary" data-icon="call">call</span>
                <span className="font-label text-xs tracking-widest">+91 11 4050 6000</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default FAQ;
