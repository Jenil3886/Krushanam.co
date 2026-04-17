
import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const TheArchive = () => {
  return (
    <>
      <TopNavBar />
      <main className="pt-24 pb-20">
{/*  Editorial Hero Section  */}
<section className="relative h-[921px] flex items-end overflow-hidden bg-surface-container">
<div className="absolute inset-0 z-0">
<img alt="" className="w-full h-full object-cover grayscale-[20%] opacity-90 scale-105" data-alt="Macro cinematic shot of hand-woven vintage silk saree with intricate gold zari borders resting on a carved wooden loom in warm sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgCiUSMtxQM-WBSwWWKy5E_6mIUS3R6nifONcdCD7v1E692PvEueWEprwq1yA28VfRBKeciIDpuHW4qVIvTofroW8OZ-G1GGNhQQTmjdHh_JCCs0lwRy6Tuuc0Ana7tYiAM5cwJD5jQfeXiyxHPwsqdVDUnpaQ4sBvq2yXk6am8rvv3nQllXhDB06JUHM8N85AsjLjR85e1FdB9si1uD10Gi85ZMIfz0zfm6ctcij4C0BEYEp6P9j0S4Owkj5MH9UWiJxLYm8sO0-_"/>
<div className="absolute inset-0 hero-gradient"></div>
</div>
<div className="site-container relative z-10 pb-24 w-full">
<div className="max-w-4xl">
<span className="label-md uppercase tracking-[0.4em] text-secondary mb-6 block">PRIVATE ARCHIVE</span>
<h1 className="font-headline text-[clamp(3.5rem,8vw,6rem)] leading-tight text-primary mb-8">The Timeless <br/>Chronicles</h1>
<p className="font-body text-xl text-on-surface-variant max-w-2xl leading-relaxed">
                        A curated anthology of one-of-a-kind heritage pieces, retired patterns, and artisanal masterpieces that define the lineage of our atelier. 
                    </p>
</div>
</div>
</section>
{/*  The Curation Grid  */}
<section className="py-32 bg-surface">
<div className="site-container">
<div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
{/*  Large Editorial Block  */}
<div className="md:col-span-7 flex flex-col gap-12">
<div className="group relative">
<div className="overflow-hidden">
<img alt="" className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Exquisite vintage emerald green Banarasi saree with heavy gold brocade draped elegantly on a stone bust in a minimalist museum gallery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUY00-tgnKss5canBdD-AF2eyY84ZIZ25rqk6vPkYhaoCt44EdJN33dhcAkG7LPoVfY64pRps1BI5tU0wX5qm3srD5FfSJ6m3iXmd6U4nCzUkJieZ-RQ14eWe-T5JsFPq9zRV7UkKWfUHJJn5FJJHP9jx0kmXB1Bo77K9hs4zPtbWFmzCV1JUV74z2nZlZl3IFqjd6Ol8DyeSUWQMbLj_bK3b70HFpJlmr61veA02Z7W9xQl6Fh_saxvyIgO-QtGsXS0DSYdtweysa"/>
</div>
<div className="mt-8">
<div className="flex justify-between items-baseline mb-4">
<h3 className="font-headline text-3xl text-primary">The Imperial Emerald (1994)</h3>
<span className="label-md text-secondary tracking-widest">RARE COLLECTIBLE</span>
</div>
<p className="font-body text-on-surface-variant leading-loose mb-8">
                                Crafted over 14 months by master weavers in Varanasi, this piece features the extinct 'Nakshi' technique. The gold thread is treated with a proprietary heritage wash to maintain its luster for decades.
                            </p>
<button className="silk-button px-10 py-4 text-on-primary label-md tracking-widest transition-all duration-300 hover:shadow-xl hover:-translate-y-1 active:scale-95">REQUEST ACCESS</button>
</div>
</div>
</div>
{/*  Secondary Story Column  */}
<div className="md:col-span-5 flex flex-col gap-24 pt-24 md:pt-48">
<div className="bg-surface-container-high p-12 relative">
<div className="absolute -top-12 -left-8 w-24 h-24 bg-secondary flex items-center justify-center rounded-full text-on-secondary">
<span className="material-symbols-outlined !text-4xl" data-icon="history_edu">history_edu</span>
</div>
<h4 className="font-headline text-2xl mb-6 text-primary">The Archive Protocol</h4>
<p className="font-body text-sm leading-relaxed text-on-surface-variant mb-6">
                            Pieces in the Heritage Archive are no longer in production. Ownership is granted via inquiry only to ensure these textiles continue to be preserved in collections that value their historical significance.
                        </p>
<Link className="font-label text-xs font-bold uppercase tracking-widest text-secondary border-b border-secondary/30 pb-1 hover:border-secondary transition-colors inline-block" to="/story">LEARN ABOUT PRESERVATION</Link>
</div>
<div className="group">
<img alt="" className="w-full aspect-square object-cover mb-8 filter sepia-[0.2]" data-alt="Detail shot of intricate silver and gold zari embroidery on deep crimson vintage velvet fabric with floral motifs" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2Dw6iz3nhdtPN3RdHPSQpuAUS626ZCKE8LclSiHwigklCOjF9waVS3L9fQGP-EsfXHKK8Dlp2gwqqTkK6pvcNPMHeCXs-Z9sz-mRhiNN99jvqc6NtTfENDgchAeOYjBqQ75hQxGKsmZr0A1ruF2US8Z7PGYGT4AtOaAkivGx_qxo5HMbq-VFDuXyp_gRZ75asSJv6VaWYbH4kfT5fL9BxeVqW-jQJkC-tIAcuxhlF3NO0Lg1JCdeJU9LfOrYxhJ7uSfKrVACt7i4Y"/>
<h3 className="font-headline text-2xl text-primary mb-2">Crimson Velvet Noir</h3>
<p className="font-body text-sm text-on-surface-variant mb-6 uppercase tracking-wider">A/W 2002 Collection</p>
<button className="font-label text-xs font-bold uppercase tracking-widest text-primary border border-outline-variant/40 px-6 py-3 hover:bg-primary hover:text-on-primary transition-all duration-300">INQUIRE</button>
</div>
</div>
</div>
</div>
</section>
{/*  Tonal Layering Section  */}
<section className="bg-surface-container-low py-32 overflow-hidden">
<div className="site-container">
<div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
<div className="max-w-2xl">
<h2 className="font-headline text-5xl text-primary mb-6">Textile Archeology</h2>
<p className="font-body text-on-surface-variant">Exploring the lost weaves of the Deccan Plateau through archived samples and restored silhouettes.</p>
</div>
<div className="flex gap-4">
<div className="w-12 h-0.5 bg-secondary mb-3"></div>
<span className="label-md text-secondary">VOLUME IV / SERIES II</span>
</div>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
{/*  Asymmetrical Gallery Cards  */}
<div className="group cursor-pointer">
<div className="aspect-[3/4] overflow-hidden mb-4">
<img alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Artisanal hands weaving delicate gold silk thread on a traditional wooden loom, soft atmospheric lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCynjcBEwLzPnt2lM39eGb67-pY1dy0N2hMJYO5bkLpUvzMr_ZxiYwJ_7wsA2Y4nVGoVECk5QiJqhvK_b36VUR6CfE37Bib86h0MJnWw7iOodtNpDrJc6Bp9yfiTJeTPTtfAYE1-iCf_aaR932ECG6BXWzq3Grgkdv2jQ7hT4Qi3jSs0tE01AXGCbKvEx22Msgo0sepm8fgAg7q6aWveM_tKSVyOqI-sVdzbb-ponstpMc4wlcNWg3-slEQxrkawEwJEEM8QbC5RWLM"/>
</div>
<span className="label-md text-stone-400 text-[10px]">RESTORATION 01</span>
</div>
<div className="group cursor-pointer pt-12">
<div className="aspect-[3/4] overflow-hidden mb-4">
<img alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Draped saree on mannequin in dark studio setting with a single spotlight highlighting the metallic texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGt1Lx9tYLxXyKC_Jqox4QXsY_E9uJAYKF6LEHTaIny7K4oaxvfQWOen0RbIOawKN7oaOpKGAkASD6gsNhSYfXFj9viADQCCkFtQ9Bfp-8gnj6O7bZvxkse7s9O9x6LjYu1ESCVP_YJAC1Fcyuy2uu832D0REQtNp7Glt507HVkk-xDClyzh1znbBHn4aW6KlyFLTHHMiY9ifGTEaXFaWAHpMQh7T_Sd2LjNZBUkLrOshIQGnr0g40j6PtxiFIZeJ5UjSeC4beJTjD"/>
</div>
<span className="label-md text-stone-400 text-[10px]">RESTORED SILHOUETTE</span>
</div>
<div className="group cursor-pointer">
<div className="aspect-[3/4] overflow-hidden mb-4">
<img alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Model in motion wearing a flowing archival white and gold lehenga, blurred background, high fashion photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuKj_uh6LMaHi9sQSJfAlADT83aKfzSYj6Jdeo5d4MwvxReojUO2oo7gUobAhf_Dmx13b4afuFxVOmjW0Q342IdcChWQyEPXePa_-6oKzSGqepb7Ua1rmQM-kJJORR1b2fLGYNgcYiY_t1K-tOVyQpcRsX8jHWvidHMJJjhve-HOueRJHm1sLBHcNwesldeAegzaH00i5YXzvGVK1dYpq5S0DjYDlbqvQY8SjPUyXXJ-0mGJEGnFwr_VI3yaQ9s1JwrCXAN2JCX4oN"/>
</div>
<span className="label-md text-stone-400 text-[10px]">EDITORIAL SNAPSHOT</span>
</div>
<div className="group cursor-pointer pt-12">
<div className="aspect-[3/4] overflow-hidden mb-4">
<img alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Close up of a series of archival fabric swatches organized in a museum-style display case with labels" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQho_ZQgmuyyv_gt0TE8wYCoKkyDO4otMH9YwagWDuSlGGAM-eZjqdMuSFtdrYbZxsa8zQdv2BK1s937S47ghnrEJ5hv5oOM3P2z8VzhIa1POBnzNOOPDcCjdjrYi1V71BPOx2hmRK4wDdcMqNULktQ1tlUS59T-vPiFk6lYx3ssFdDv2x51Z3IKrqiq7BidCBBx6gFqGW43K5BqAlxpRhfxw-pHpuzXQbLTH6a7PSc6K3MbcJl_Q8BdcvDyXoDIHouDr-5OUCo38Q"/>
</div>
<span className="label-md text-stone-400 text-[10px]">SWATCH ARCHIVE</span>
</div>
</div>
</div>
</section>
{/*  Access Modal (Conceptual Component for Inquire)  */}
<section className="py-40 flex justify-center bg-surface">
<div className="max-w-3xl text-center px-6">
<div className="w-16 h-16 border border-secondary/20 rounded-full flex items-center justify-center mx-auto mb-10">
<span className="material-symbols-outlined text-secondary" data-icon="lock_open">lock_open</span>
</div>
<h2 className="font-headline text-4xl text-primary mb-8 tracking-tight">The Private Client Directory</h2>
<p className="font-body text-on-surface-variant leading-loose mb-12">
                    The Archive is updated quarterly with restored masterpieces and acquisitions. Join our curated directory to receive direct invitations to private viewings and early access to the Archive Collection.
                </p>
<div className="flex flex-col md:flex-row gap-4 items-center justify-center">
<input className="bg-transparent border-b border-outline-variant/40 py-4 px-2 w-full md:w-80 focus:outline-none focus:border-primary font-label text-xs tracking-widest transition-colors" placeholder="YOUR EMAIL ADDRESS" type="email"/>
<button className="silk-button px-10 py-4 text-on-primary label-md tracking-widest w-full md:w-auto">REQUEST ENTRY</button>
</div>
</div>
</section>
</main>
      <Footer />
    </>
  );
};

export default TheArchive;
