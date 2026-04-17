
import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const TheStory = () => {
  return (
    <>
      <TopNavBar />
      <main>
{/*  Hero Section  */}
<section className="site-container relative min-h-[921px] flex flex-col justify-center items-center pt-12 pb-24 overflow-hidden">
<div className="z-10 text-center max-w-5xl">
<span className="label-md uppercase tracking-[0.4em] text-secondary mb-6 block">Est. 1924</span>
<h1 className="serif-display text-[5rem] md:text-[8rem] leading-[0.9] text-primary mb-12">The Silent <br/>Thread</h1>
<p className="max-w-2xl mx-auto body-md text-on-surface-variant leading-relaxed text-lg italic">
                    "A century of weaving history into silk, preserving the architectural soul of Indian textiles through generations of hands."
                </p>
</div>
<div className="absolute inset-0 -z-10 opacity-10 bg-fixed grayscale pointer-events-none" data-alt="Monochrome macro shot of antique wooden handloom components with soft highlights on grain and texture." >
</div>
</section>
{/*  Asymmetric Narrative Section  */}
<section className="site-container py-32 grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
<div className="md:col-span-7">
<div className="aspect-[4/5] bg-surface-container overflow-hidden">
<img alt="Heritage Atelier Artisan" className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 hover:scale-105" data-alt="Black and white high-contrast editorial photo of an elderly master weaver's hands precisely manipulating silk threads on a traditional loom." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCccWtsVjAkOc8U739gbEJ4AFaKpdbY5QYJBTW0AOG11l7Mnvu1j9LLq2xGWxHkZvqit4NsKyaOTQ0X1ThyZDDrmQjGn-dvakWhKvuvMuH4ASZxOBmISVFZgAJCSKtc4Ou-qCSCgNsMterFCilR8XPlAQExJfBgb_r9XSXKGFdSzVyxGuNz7j4gcFqFBLWf-gVLWWg4PyTg2mHt4gwZe9AJipWCf2R_-xAS23h4IRbdQP4nhDrvC6ZxSOBbymnIV7pwVfz53nrmMoXv"/>
</div>
<div className="mt-8 flex items-center justify-between">
<span className="font-serif italic text-on-surface-variant">Master Weaver, Banaras</span>
<span className="text-[10px] uppercase tracking-widest text-secondary">Chapter I: The Genesis</span>
</div>
</div>
<div className="md:col-span-5 md:pt-24">
<h2 className="serif-display text-4xl mb-8 leading-tight">Born in the <br/>Dunes of Time</h2>
<div className="space-y-6 text-on-surface-variant body-md leading-loose">
<p>Heritage Atelier began not as a brand, but as a preservation movement. In 1924, amidst the shifting landscapes of a changing India, our founders recognized that the language of our textiles was being silenced by industrialization.</p>
<p>We sought out the master craftsmen who held the secrets of the Zari—not just as a technique, but as a lineage. Every saree we produce today carries the genetic memory of that first loom in our ancestral haveli.</p>
</div>
</div>
</section>
{/*  The "Bindi" Separator  */}
<div className="flex justify-center py-20">
<div className="w-1.5 h-1.5 bg-secondary rotate-45"></div>
</div>
{/*  Craftsmanship Bento Grid  */}
<section className="py-32 bg-surface-container-low">
<div className="site-container">
<div className="mb-20 text-center">
<h2 className="serif-display text-5xl mb-4 text-primary">The Sacred Geometry</h2>
<p className="label-md tracking-widest text-on-surface-variant">Our three pillars of textile architecture</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/*  Column 1  */}
<div className="space-y-8 flex flex-col">
<div className="aspect-square bg-surface-container overflow-hidden">
<img alt="Raw Material" className="w-full h-full object-cover grayscale" data-alt="Macro black and white photography of raw mulberry silk hanks, showing fine filament detail and soft shimmering highlights." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPRB9l4_2CAnZhYbZ5XcSZadwlQeKhSKlu_yqrSy1jOUAAvmotcCV96mN8qCQO_EEBLD2MSSLHPxrEXhDl13Los2a-dpjPYQHpBPIaM3LFb4tptm5JzaB34zmr2cECfYKsZc7ZzB4S3VxXV7T3CZhBfCHhyBJXxWN2dyo2zLuNCTY9LTCqXGcTGtEQlP4Y7Mjo_H44k3a7cu79TXGmDUaVzhKtZx9RdHd1C9K3Kii2ToM8ohEsfV0WA0Xu_htcgLgstXWoeXkz0QBn"/>
</div>
<div>
<h3 className="title-lg mb-2 text-primary">01. The Origin</h3>
<p className="body-md text-on-surface-variant leading-relaxed">Sourcing is our first act of design. We exclusively use pure mulberry silk and 24k gold-dipped silver zari from certified cooperatives.</p>
</div>
</div>
{/*  Column 2  */}
<div className="space-y-8 flex flex-col md:translate-y-24">
<div className="aspect-square bg-surface-container overflow-hidden">
<img alt="The Loom" className="w-full h-full object-cover grayscale" data-alt="Wide angle black and white shot of a traditional handloom workshop with natural light streaming through high windows onto wooden looms." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiAD2BzpDbOCG1pcX-MmtOfegLT-fVB4k1Ew0OJ7Dl7BTPsYdnZcDR6qf6Ct-8qFbrY7-f0mezTDLMY_yuS6EUkJFsmMVOJlFmihE5GPtyWhUDDa6pgRMK1lC3sK4Ra-wPSLnP41jrj0NssUkvPzKi2ou91qGhYkeH23GVdCdh_LuiPItD989JWfMkGX09b7UAswv8bOyui2y3RtfeO8GchZ7lhZ7U3pqtjbedzur03wRwQau3mZ3SGO4BH3pYdR9dfm7Gx-miIk_v"/>
</div>
<div>
<h3 className="title-lg mb-2 text-primary">02. The Cadence</h3>
<p className="body-md text-on-surface-variant leading-relaxed">A single lehenga takes over 800 hours of rhythmic labor. Each throw of the shuttle is a deliberate choice made by a human hand, never a machine.</p>
</div>
</div>
{/*  Column 3  */}
<div className="space-y-8 flex flex-col">
<div className="aspect-square bg-surface-container overflow-hidden">
<img alt="Final Drape" className="w-full h-full object-cover grayscale" data-alt="Close-up monochrome editorial of pleated silk fabric showing the sculptural quality of the textile and fine zari embroidery." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_b4tcmFmCGu-NMg0BiVOj_9kLnMgFJa7mtCNZGrRHBQCpbbl9VQLg7QDuHbLMqdxugnG6nRtKK1of7bowfzIdMHclv88n-1Haxh_cguNffCrJq9ISYFAnu0o9Ghm5kcvBvDkDPbOin88ljFNjQiVOjQut2WcouL_g3-ubIHmJb2o__1FBTtC817h13PZvDU7CD2kczoa6akOEFCkQUlJlsa42YLIZEOQKaGoqlDcowxuvI7fLnxF03nawX7fVMqH3ucGEkNTGGeXh"/>
</div>
<div>
<h3 className="title-lg mb-2 text-primary">03. The Drape</h3>
<p className="body-md text-on-surface-variant leading-relaxed">Luxury is in the fall. Our textiles are engineered to breathe, to move with the wearer, and to eventually become heirlooms passed down through generations.</p>
</div>
</div>
</div>
</div>
</section>
{/*  Middle Quote Section  */}
<section className="py-48 bg-primary text-on-primary text-center relative">
<div className="max-w-4xl mx-auto z-10 relative">
<span className="material-symbols-outlined text-secondary text-5xl mb-12" data-icon="format_quote">format_quote</span>
<blockquote className="serif-display text-4xl md:text-6xl leading-tight mb-12 italic">
                    "We do not inherit the earth from our ancestors, we borrow it from our children. Our textiles are the bridges between these lifetimes."
                </blockquote>
<p className="label-md tracking-[0.3em] uppercase opacity-70">Heritage Atelier Manifesto</p>
</div>
{/*  Decorative Grain/Texture  */}
<div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
</section>
{/*  Weaver Cooperatives Section  */}
<section className="site-container py-32 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
<div className="order-2 md:order-1">
<h2 className="serif-display text-4xl mb-8">The Cooperatives</h2>
<p className="body-md text-on-surface-variant leading-loose mb-10 text-justify-editorial">
                    Heritage Atelier supports over 400 weaving families across Banaras, Kanchipuram, and Paithan. By removing intermediaries, we ensure that the value created by the artisan stays within the artisan's home. 
                    <br/><br/>
                    Our "Digital Atelier" initiative provides training in modern architectural design motifs to young weavers, ensuring the craft remains relevant for the 21st century without losing its technical soul.
                </p>
<Link className="inline-flex items-center space-x-4 group" to="/cooperatives">
<span className="label-md uppercase tracking-widest text-primary font-bold">Discover our impact</span>
<span className="w-12 h-[1px] bg-primary group-hover:w-20 transition-all duration-300"></span>
</Link>
</div>
<div className="order-1 md:order-2 grid grid-cols-2 gap-4">
<div className="space-y-4">
<img alt="Artisan portrait 1" className="aspect-[3/4] object-cover grayscale" data-alt="Candid black and white portrait of a smiling woman artisan working on intricate gold embroidery in a sun-drenched studio." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvWTA_DeCrHLKDzHTrRnCZVz810E61ZIu2_urkL_GsbzE0VzPitkJtDpCScLBl43L5m7H_89LFJ6a4LE87PaMCRw3cn1ZfLLfalKFYoCurqaqfgfHXbfO6xs0kmBY2NcbvMyBefEdES1sxjxg8cON2I40y3cETos_qfzj2yEj5bzEnRQVCdJZlQ0xJNZCwp_jeMPkVAcSt1ZLupk8Q_j6iv7jnG1aIo5HauudvfyTZGUbz0w6BYGAswOnTmROCUuSsCdg-WlhJq1up"/>
<img alt="Workshop detail" className="aspect-square object-cover grayscale" data-alt="Artistic monochrome close-up of spools of thread neatly arranged in a workshop, casting rhythmic shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbBvEdwfGSkyQuOn47lRRzjLKfYxAzZBNsXT5hk599YIcLI942fhSSukz9J0QmubJcBkNZSTbXKzFWuzi2SwImkScEv2x-ho2MVNA8ZwPo8RdgfO5-_QLqLc5g3PSiGaMVAN0II_oTnoJCvlJngd4rEJ0zXpxYbNrYvp7wP2pKcpeWEaRPfQnAmT7GF0YcbMvrIXutzHNMjn-UjcxbVavcFWfGp5-04SM9RAyCSWbiS7g40AIRzRcICX8nf6D0jc5sW7W76sfNASJx"/>
</div>
<div className="pt-12 space-y-4">
<img alt="Fabric detail" className="aspect-square object-cover grayscale" data-alt="Highly detailed black and white texture shot of hand-woven silk displaying a complex geometric weave pattern." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKKZ0vb8MkLgUKD9FqQFASiXF-bLkdWZwn1qY397wdT5enBwa2BbOUYJiyzFAKTZp2wlGCUNrk2pd3IR5SXNcHq3sy-XoS6_ZpR1JD5aIIzsPqtfqhcyw0ESbIs0uMykTUCXO0WI2Nt4SaQ3dCKwRCbs5qeMqsl7tlPXunM3zmvU24zCIICT_qLSvkPMyTzTIcyvBRiPyFeTbZR1t6apPDmeO2Fg6p9plHvH8Ay_I8ZluD0ievnBkdHErngaw7d2geNLRTQ0YSaUB4"/>
<img alt="Artisan portrait 2" className="aspect-[3/4] object-cover grayscale" data-alt="Low-angle black and white shot of a weaver operating a large wooden loom, showing the scale and complexity of the machinery." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOp4G6HQUTM0qjJmWTZMrJLysCevxu0ym2UfHl96V5vD4Iz4oqww1EfULMGs58BMBafbuhKHERfCnMmARaxlEKhxoBJpHdSy19bP6dBXoCCkQN2AZv5_CEBbkQzznhiL1Dx7zANLgjshvkbJ6YQZubaOEtqLeNH31QJoOw0scfmZaTPqSR8W-Fqf0n6K3TxoLiAJ1EAbxmHDe6uMfg1Fmo2XDpmvBPzcmRIwtlt9eunOKrKAgrYhLZ5Nm7uBF6n58X_1WeB0oXGPtz"/>
</div>
</div>
</section>
{/*  Newsletter CTA / The Story Footer  */}
<section className="site-container border-t border-outline-variant/20 py-24 text-center bg-surface-container-highest/30">
<h3 className="serif-display text-3xl mb-8">Join the Archive</h3>
<p className="body-md text-on-surface-variant mb-12 max-w-xl mx-auto">Subscribe to receive editorial stories on textile history and exclusive early access to our limited Archive drops.</p>
<div className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
<input className="flex-1 bg-transparent border-b border-outline-variant py-2 label-md focus:outline-none focus:border-primary transition-colors" placeholder="Email Address" type="email"/>
<button className="bg-primary text-on-primary label-md px-8 py-3 uppercase tracking-widest hover:opacity-90 transition-opacity">Subscribe</button>
</div>
</section>
</main>
      <Footer />
    </>
  );
};

export default TheStory;
