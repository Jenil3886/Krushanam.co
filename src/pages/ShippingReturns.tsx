
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const ShippingReturns = () => {
  return (
    <>
      <TopNavBar />
      <main className="pt-32 pb-24 px-6 md:px-12 max-w-[1200px] mx-auto">
{/*  Hero Title Section  */}
<div className="mb-20 text-center md:text-left">
<h1 className="font-headline text-5xl md:text-7xl mb-6 text-primary tracking-tight leading-tight">Shipping &amp; <br/><span className="italic font-normal">Careful Returns</span></h1>
<p className="font-body text-on-surface-variant max-w-xl text-lg leading-relaxed opacity-80">
                Our artisanal pieces are crafted with patience. We ensure their journey from our atelier to your home is handled with equal reverence.
            </p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
{/*  Sidebar Navigation (Desktop)  */}
<aside className="hidden lg:block lg:col-span-3 sticky top-40 h-fit">
<div className="space-y-6">
<div>
<h3 className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary mb-4">Categories</h3>
<ul className="space-y-3">
<li><a className="text-primary font-semibold border-b border-secondary pb-1 block w-fit font-label text-xs uppercase tracking-widest" href="#domestic">Domestic Shipping</a></li>
<li><a className="text-stone-500 hover:text-primary transition-colors block font-label text-xs uppercase tracking-widest" href="#international">International</a></li>
<li><a className="text-stone-500 hover:text-primary transition-colors block font-label text-xs uppercase tracking-widest" href="#returns">Return Policy</a></li>
<li><a className="text-stone-500 hover:text-primary transition-colors block font-label text-xs uppercase tracking-widest" href="#care">Textile Care</a></li>
</ul>
</div>
<div className="pt-8 border-t border-outline-variant/20">
<p className="font-label text-[10px] uppercase tracking-widest text-stone-400 mb-2">Need Help?</p>
<p className="text-sm text-on-surface">concierge@heritage.com</p>
</div>
</div>
</aside>
{/*  Main Content Area  */}
<div className="lg:col-span-9 space-y-24">
{/*  Domestic Shipping Section  */}
<section className="scroll-mt-40" id="domestic">
<div className="mb-8">
<span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary">01. Service &amp; Timelines</span>
<h2 className="font-headline text-3xl mt-2 text-primary">Domestic Logistics</h2>
</div>
<div className="bg-surface-container-low p-8 md:p-12 space-y-6">
<div className="grid md:grid-cols-2 gap-12">
<div>
<h4 className="font-headline text-xl mb-3">Order Processing</h4>
<p className="text-on-surface-variant leading-relaxed text-sm">
                                    Each garment is inspected by our quality artisans before dispatch. Ready-to-ship items are processed within 3-5 business days. Bespoke or made-to-order sarees may require 4-6 weeks for weaving and finishing.
                                </p>
</div>
<div>
<h4 className="font-headline text-xl mb-3">Shipping Costs</h4>
<p className="text-on-surface-variant leading-relaxed text-sm">
                                    We offer complimentary standard shipping across India on all orders above ₹25,000. For orders below this value, a flat nominal fee of ₹250 is applied at checkout.
                                </p>
</div>
</div>
</div>
</section>
{/*  International Shipping Section  */}
<section className="scroll-mt-40" id="international">
<div className="mb-8">
<span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary">02. Global Reach</span>
<h2 className="font-headline text-3xl mt-2 text-primary">International Orders</h2>
</div>
<div className="space-y-12">
<div className="relative aspect-[21/9] overflow-hidden">
<img alt="Antique wooden shipping crate" className="w-full h-full object-cover grayscale opacity-80" data-alt="Close-up of a vintage weathered wooden shipping crate with faded stenciled markings in soft atmospheric lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBypLHEMGQhxphD2WYi65gt2BnRIcyW4qbJ7-yZeiSFyIaq6a1eFGAzejNX6jeyRmk-V6enK92lGNmiHu50YaGgqqo5TyFAFSrOCBeiif1UpYR5fTFp2HxeWj4Fp_hr1UTu8Wx99Z7ouGdv36I6CqO1IR5UxCB0GtCg1dC6qfuLPYTaWtYnRBmO3HKM2rqyUI2as8D0VRAzNRT4t1NWNbR7b7Be5pvagOPN2TjMdVWfvACiDp7CmPVuS6CTWMx1Ha_ZCKTWoFXakxwE"/>
<div className="absolute inset-0 bg-primary/10"></div>
</div>
<div className="grid md:grid-cols-2 gap-12 items-start">
<p className="text-on-surface-variant leading-relaxed italic border-l-2 border-secondary pl-6">
                                "Our textiles carry the soul of Indian villages to the furthest corners of the world."
                            </p>
<div className="text-sm text-on-surface-variant leading-relaxed space-y-4">
<p>We ship to over 40 countries via DHL Express and FedEx. Estimated delivery for international orders is 7-12 business days from the date of dispatch.</p>
<p><strong>Customs &amp; Duties:</strong> Please note that import duties and taxes are determined by your local customs authority and are the sole responsibility of the customer upon delivery.</p>
</div>
</div>
</div>
</section>
{/*  Returns Policy (Accordion Style)  */}
<section className="scroll-mt-40" id="returns">
<div className="mb-8">
<span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary">03. The Guarantee</span>
<h2 className="font-headline text-3xl mt-2 text-primary">Return &amp; Exchange</h2>
</div>
<div className="divide-y divide-outline-variant/30">
{/*  Accordion Item 1  */}
<div className="py-6">
<button className="w-full flex justify-between items-center text-left group">
<span className="font-headline text-lg group-hover:text-secondary transition-colors">Our Return Philosophy</span>
<span className="material-symbols-outlined text-secondary">add</span>
</button>
<div className="mt-4 text-on-surface-variant text-sm leading-relaxed max-w-2xl">
                                As our products are handcrafted, slight variations in weave and color are a testament to the artisan's hand and are not considered defects. However, your satisfaction is paramount. We accept returns within 7 days of delivery for standard items.
                            </div>
</div>
{/*  Accordion Item 2  */}
<div className="py-6">
<button className="w-full flex justify-between items-center text-left group">
<span className="font-headline text-lg group-hover:text-secondary transition-colors">Non-Returnable Items</span>
<span className="material-symbols-outlined text-secondary">add</span>
</button>
<div className="mt-4 text-on-surface-variant text-sm leading-relaxed max-w-2xl">
                                Made-to-order, custom-stitched garments, and items purchased during our private archive sales are final sale and cannot be returned or exchanged.
                            </div>
</div>
{/*  Accordion Item 3  */}
<div className="py-6">
<button className="w-full flex justify-between items-center text-left group">
<span className="font-headline text-lg group-hover:text-secondary transition-colors">Initiating a Return</span>
<span className="material-symbols-outlined text-secondary">add</span>
</button>
<div className="mt-4 text-on-surface-variant text-sm leading-relaxed max-w-2xl">
                                Please email returns@heritage.com with your order number and images of the garment with tags intact. Our concierge team will guide you through the secure pickup process.
                            </div>
</div>
</div>
</section>
{/*  Help CTA  */}
<div className="bg-[#ebe8e2] p-12 text-center">
<h3 className="font-headline text-2xl text-primary mb-4">Still have questions?</h3>
<p className="font-body text-stone-600 mb-8 max-w-md mx-auto text-sm">Our artisans and support team are available Monday through Saturday to assist with your inquiries.</p>
<button className="silk-button text-on-primary font-label text-[10px] tracking-[0.2em] uppercase px-12 py-5 rounded-sm hover:opacity-90 transition-all duration-300">
                        Chat with Concierge
                    </button>
</div>
</div>
</div>
</main>
      <Footer />
    </>
  );
};

export default ShippingReturns;
