
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const PrivacyTerms = () => {
  return (
    <>
      <TopNavBar />
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
{/*  Hero Header  */}
<section className="mb-20 text-center">
<span className="label-md text-secondary tracking-[0.2em] uppercase mb-4 block">Legal Framework</span>
<h1 className="text-5xl md:text-7xl font-headline text-primary mb-8 leading-tight">Privacy Policy &amp; Terms of Use</h1>
<p className="text-on-surface-variant font-body max-w-2xl mx-auto text-lg leading-relaxed">
                At Heritage Atelier, we treat your data with the same precision and care as we do our hand-woven textiles. This document outlines our commitment to your digital security and the terms of our shared journey.
            </p>
</section>
{/*  Dynamic Content Section  */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-16">
{/*  Sidebar Navigation (Anchor Links)  */}
<aside className="md:col-span-3 hidden md:block">
<div className="sticky top-40 space-y-6">
<div className="h-px bg-outline-variant/20 w-full mb-8"></div>
<nav className="flex flex-col gap-4">
<a className="text-xs uppercase tracking-widest font-bold text-primary border-l-2 border-secondary pl-4" href="#privacy">Privacy Policy</a>
<a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors pl-4" href="#data-usage">Data Usage</a>
<a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors pl-4" href="#terms">Terms of Use</a>
<a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors pl-4" href="#intellectual-property">Intellectual Property</a>
<a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors pl-4" href="#cookies">Cookie Policy</a>
</nav>
</div>
</aside>
{/*  Legal Content Canvas  */}
<div className="md:col-span-9 space-y-24">
{/*  Privacy Section  */}
<section className="scroll-mt-40" id="privacy">
<h2 className="text-3xl font-headline text-primary mb-8 border-b border-outline-variant/10 pb-4">1. Privacy Policy</h2>
<div className="space-y-6 text-on-surface-variant leading-relaxed font-body">
<p>Our commitment to privacy is absolute. We collect information solely to enhance your bespoke shopping experience and ensure the safe delivery of our artisanal products to your doorstep.</p>
<div className="bg-surface-container-low p-8 rounded-sm">
<h3 className="title-lg text-primary mb-4">Information We Collect</h3>
<ul className="space-y-4">
<li className="flex gap-4">
<span className="text-secondary font-bold">01.</span>
<span>Personal identification details shared during account creation or checkout.</span>
</li>
<li className="flex gap-4">
<span className="text-secondary font-bold">02.</span>
<span>Transactional data related to your heritage garment acquisitions.</span>
</li>
<li className="flex gap-4">
<span className="text-secondary font-bold">03.</span>
<span>Technical interaction data to optimize the Digital Atelier performance.</span>
</li>
</ul>
</div>
</div>
</section>
{/*  Data Usage Section  */}
<section className="scroll-mt-40" id="data-usage">
<h2 className="text-3xl font-headline text-primary mb-8 border-b border-outline-variant/10 pb-4">2. Data Usage &amp; Protection</h2>
<div className="space-y-6 text-on-surface-variant leading-relaxed font-body">
<p>We leverage advanced encryption protocols to safeguard your sensitive information. Your data is never sold to third-party marketplaces; it remains within the Heritage Atelier ecosystem for the sole purpose of fulfillment and personalized curation.</p>
<div className="aspect-[16/6] w-full overflow-hidden grayscale opacity-80 hover:grayscale-0 transition-all duration-700">
<img className="w-full h-full object-cover" data-alt="Macro detail of delicate silk fabric threads being woven together on a traditional loom under soft studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_x-83xML-I3TosOe-jZdzyPdxwv208kpG6nUrVI-DqLWIUpmB8EAkorWDvdBlglXCrBnxF-RzlBqTbjKq_RcokKgSWhUJx6j_1eF2SrmWIhy8EZ6E7rsrJVcTrpBVRO0W6ETfF5CK-R5XsuT4D_6CPGPfehZYWSwU6WlEW-dMl4w7ActKCvjvQrGqAwyUOtyxBTxkcwbyYI_uiYk9LcB3LwUdH1P98qyv_-8ArrAoWDLA4h_CKvdhBCmjaWTkXJDLuP3GPqXKbXQW"/>
</div>
</div>
</section>
{/*  Terms of Use  */}
<section className="scroll-mt-40" id="terms">
<h2 className="text-3xl font-headline text-primary mb-8 border-b border-outline-variant/10 pb-4">3. Terms of Use</h2>
<div className="space-y-6 text-on-surface-variant leading-relaxed font-body">
<p>By accessing Heritage Atelier, you agree to respect the artistic integrity of our platform. Users are prohibited from using automated systems to scrape content or disrupt the curated experience of other patrons.</p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="border border-outline-variant/20 p-6">
<h4 className="label-md text-primary mb-2 font-bold uppercase tracking-widest">Eligibility</h4>
<p className="body-md">Patrons must be of legal age to enter into binding contracts within their respective jurisdictions.</p>
</div>
<div className="border border-outline-variant/20 p-6">
<h4 className="label-md text-primary mb-2 font-bold uppercase tracking-widest">Accounts</h4>
<p className="body-md">You are responsible for maintaining the confidentiality of your digital atelier credentials.</p>
</div>
</div>
</div>
</section>
{/*  Intellectual Property  */}
<section className="scroll-mt-40" id="intellectual-property">
<h2 className="text-3xl font-headline text-primary mb-8 border-b border-outline-variant/10 pb-4">4. Intellectual Property</h2>
<div className="space-y-6 text-on-surface-variant leading-relaxed font-body">
<p>All designs, textile patterns, photography, and written narratives on this platform are the exclusive property of Heritage Atelier. These works are protected by international copyright laws and represent the collective labor of our master weavers and designers.</p>
<blockquote className="border-l-4 border-secondary pl-8 py-4 italic text-primary text-xl font-headline">
                            "The thread of tradition is held by the hands of the artisan, protected by the laws of the atelier."
                        </blockquote>
</div>
</section>
{/*  Cookie Policy  */}
<section className="scroll-mt-40" id="cookies">
<h2 className="text-3xl font-headline text-primary mb-8 border-b border-outline-variant/10 pb-4">5. Cookie Policy</h2>
<div className="space-y-6 text-on-surface-variant leading-relaxed font-body">
<p>We use essential cookies to maintain your shopping cart and preferred language settings. Analytical cookies help us understand which collections resonate most with our global community, allowing us to refine our seasonal offerings.</p>
<div className="flex flex-wrap gap-4 pt-4">
<button className="bg-primary text-on-primary px-8 py-3 label-md uppercase tracking-widest hover:opacity-90 transition-opacity">Manage Preferences</button>
<button className="border border-outline-variant px-8 py-3 label-md text-primary uppercase tracking-widest hover:bg-surface-container transition-colors">Opt-Out</button>
</div>
</div>
</section>
</div>
</div>
{/*  Contact Support Tonal Card  */}
<section className="mt-32 bg-surface-container-high p-12 text-center">
<h3 className="text-3xl font-headline text-primary mb-4">Questions regarding our terms?</h3>
<p className="body-md text-on-surface-variant mb-8 max-w-xl mx-auto">Our concierge team is available to clarify any aspect of our privacy practices or terms of service.</p>
<a className="inline-block text-secondary border-b border-secondary pb-1 label-md tracking-[0.2em] uppercase hover:text-primary hover:border-primary transition-all" href="mailto:concierge@heritageatelier.com">Contact Concierge</a>
</section>
</main>
      <Footer />
    </>
  );
};

export default PrivacyTerms;
