
import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const Accessories = () => {
  return (
    <>
      <TopNavBar />
      <main className="py-12">
<div className="site-container">
{/*  Collection Header  */}
<header className="mb-20">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
<div className="max-w-2xl">
<span className="text-secondary label-md tracking-[0.2em] uppercase block mb-4">Adornment &amp; Craft</span>
<h1 className="text-6xl md:text-8xl font-serif text-primary leading-tight mb-8">The Accessories Collection</h1>
<p className="text-on-surface-variant font-body text-lg leading-relaxed max-w-xl">
                        A curated archive of heritage craftsmanship. From hand-strung polki jewelry to intricately embroidered potlis and footwear that walks the line between tradition and modern poise.
                    </p>
</div>
<div className="flex gap-4">
<button className="flex items-center gap-2 px-6 py-3 bg-surface-container-high border-none transition-all duration-300 hover:bg-surface-dim text-label text-xs">
<span>Filter By</span>
<span className="material-symbols-outlined text-sm" data-icon="expand_more">expand_more</span>
</button>
<button className="flex items-center gap-2 px-6 py-3 bg-surface-container-high border-none transition-all duration-300 hover:bg-surface-dim text-label text-xs">
<span>Sort: Newest</span>
<span className="material-symbols-outlined text-sm" data-icon="sort">sort</span>
</button>
</div>
</div>
</header>
{/*  Product Grid  */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-x-12">
{/*  Item 1: Large Jewelry Shot (Asymmetric)  */}
<div className="md:col-span-8 group cursor-pointer">
<div className="relative overflow-hidden aspect-[16/9] mb-6">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="extreme close-up of intricate gold bridal necklace with emeralds and rubies on soft cream silk background with cinematic warm lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4IieU6pvew2_oRK6GAOTizozvK8FN2z1lzIiXxiMPlja3YTjPEwUtiZZamrw32w2iMS7TjahDW5JfhMkL058SSc0iBWbcIIRbhyaOGhE3BVnmtYb3CWogbGpwU_BeLyG0WcTOFwmyfiPWXcbYjqXoRCLWAA5x4tT15x8Eeqvvb5EUFkh8TGsTz7taxozC4atc7r8h5n7_Vr8Au8ItQXyDimNW1JXekrqjiGFHTYbbpcvadncLE4113wZjeVUtsfmyo2hoXQN3Oa_g"/>
<div className="absolute top-6 left-6 bg-surface/90 backdrop-blur px-4 py-1 text-label text-[10px]">High Craft</div>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="text-2xl font-serif text-primary mb-1">Meenakari Heritage Choker</h3>
<p className="text-on-surface-variant body-md italic">Hand-painted enamel set in 22kt gold</p>
</div>
<span className="text-xl font-body font-light">₹1,85,000</span>
</div>
</div>
{/*  Item 2: Vertical Potli  */}
<div className="md:col-span-4 group cursor-pointer pt-20">
<div className="relative overflow-hidden aspect-[4/5] mb-6">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="handcrafted luxury potli bag with gold zardosi embroidery and pearl tassels against a neutral textured background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD14ctPAIhuosrwnVsKvqIoe3nDTIUY6Cy721cZwO4pyFrJo7pb346_rXmVX9AWaZrlVPvGyjmcG7pVXZOSKs-WG5XQOSHioRm1B688FSZzj-t49tCVOVpADQMZ_PawupLfoJ2ylhTcWjshXKjpR3-I1WVQ0vjtMO7UkFatHltUsqK1T5tTHdbU04gqgjzchId02paANc57Uu4tnZ9B2DInSXB9lgYnYK3rAfMHvhRNy69uylYhM0hcD2K-ArzdF-MlIUB3PaTjpMfG"/>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="text-xl font-serif text-primary mb-1">Zardosi Velvet Potli</h3>
<p className="text-on-surface-variant body-md italic">Burgundy velvet with gold wirework</p>
</div>
<span className="text-lg font-body font-light">₹14,500</span>
</div>
</div>
{/*  Item 3: Footwear (Detail focus)  */}
<div className="md:col-span-4 group cursor-pointer">
<div className="relative overflow-hidden aspect-[4/5] mb-6">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="pair of traditional punjabi juttis with intricate mirror work and silver embroidery on a pale stone surface with soft shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_mDYIMGt4HI9uo5o2wiXhEgMOM7d2IpVTH5J2Se7pWCk7_YinB5pOEg1IN6xjkgT7T3q2WsjLt1CxhzSvnucqKBl0sXTzSEqkv1ki7_Lstz0xPhqId2DHCfd4PGExglh_p4EKdlg_8VVCC1I8mtWZBffD23pnfbV0UbNDrUSTq4v3DaZ8S-2wGGpoMZvyh1val2SKxArYhR0dSvQUKbgCt90rmz1FFUNy-jYyn_yMaVK0Iu4mUyRcG_3Ys6A3jtAQyAHXVSGv5x9-"/>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="text-xl font-serif text-primary mb-1">Mirror-Work Juttis</h3>
<p className="text-on-surface-variant body-md italic">Supple leather with silver accents</p>
</div>
<span className="text-lg font-body font-light">₹8,900</span>
</div>
</div>
{/*  Item 4: Jewelry Detail  */}
<div className="md:col-span-4 group cursor-pointer">
<div className="relative overflow-hidden aspect-[4/5] mb-6">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="macro detail shot of kundan earrings with hanging pearls draped over a vintage wooden box in soft afternoon light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFZHe59Y0lK4QYPrAFWZ1c52i0EvwKwaz8-WQ_nPVFMsPUm1glE3cq1Q77qLjlMyOBfeEZRykBI9h9qgJESJgkhllTlxxbMooJPJr0dFIJRf20pUt8pZSrFLxpocryVqCd_91DI-zv_lG51tH67-gkVhoZOG0U8U0Z5aeok77AOJtlISFephOUaGwTw-ecePZR8UNovEXQo-ONgApzgfppmunNS-OVkJLRAjZ4-HzEbQ01QxDkzoU1b098XsuNqBmBTqU8kXOa2bx9"/>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="text-xl font-serif text-primary mb-1">Temple Chandbalis</h3>
<p className="text-on-surface-variant body-md italic">Antique finish with Basra pearls</p>
</div>
<span className="text-lg font-body font-light">₹42,000</span>
</div>
</div>
{/*  Item 5: Themed Shot (Full width context)  */}
<div className="md:col-span-4 flex flex-col justify-center bg-surface-container p-12 aspect-[4/5]">
<h2 className="text-4xl font-serif text-primary mb-6">The Art of the Drape</h2>
<p className="text-on-surface-variant mb-10 leading-relaxed">Accessories are the silent narrators of your ensemble. Each piece in our atelier is chosen to enhance the movement and silhouette of our couture collections.</p>
<Link className="inline-flex items-center gap-2 group" to="/story">
<span className="text-label text-xs border-b border-primary pb-1">Explore Editorial</span>
<span className="material-symbols-outlined transition-transform group-hover:translate-x-2" data-icon="arrow_right_alt">arrow_right_alt</span>
</Link>
</div>
{/*  Item 6: Small Footwear  */}
<div className="md:col-span-6 group cursor-pointer md:mt-[-80px]">
<div className="relative overflow-hidden aspect-[3/2] mb-6">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="close-up of embellished silk heels with floral embroidery on a minimalist marble pedestal with architectural shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfFDsXAutMMOOECmeISjhP8wKfC1A2I1aCFZqm6MBark3bPV14Rx8TXT85usyduiQIq_nNjR_otlwMtU5YPfff0_ApVYUNWyEmaXnd8jVlEvy32LwTjE99cqFZUHtZ8_xkS7hjO5-sWwf0tygKBZjU5mBDRDAMii461fR2YIAZwoyOq8KXxR_hjQaUHUWqHK-HDipcRhrnGfbJW6be4ioRcpyGenlVRPRHSCcAzwzI2PT27l2oVplOQHXUkhYnlQTY_I2__kLAkCZ_"/>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="text-xl font-serif text-primary mb-1">Botanical Silk Pumps</h3>
<p className="text-on-surface-variant body-md italic">Hand-embroidered Raw Silk</p>
</div>
<span className="text-lg font-body font-light">₹22,000</span>
</div>
</div>
{/*  Item 7: Bangles / Jewelry  */}
<div className="md:col-span-6 group cursor-pointer">
<div className="relative overflow-hidden aspect-[3/2] mb-6">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="stack of gold and enamel bangles with intricate patterns arranged neatly on a dark silk fabric with moody lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjMWQH7AQpITy98UnOjRQ8Z-wrtPjaD3Os08Kfr-GaQVxbnTJprd_syNELNtJ9yIsBHNgh343BRCz16JPtQfopBOB72EAN2e9agCclB7FT0gPFjw1GswDIRqiiNPyoao4M2cL9O-xkQvo3SatPdVkpBX9EgHykv4njH-0LuurnvWc3eBk-s10qwcSpbUlv9lQL_tKPHsa1tUUv5rVWDkZ52VY3JMpUWcGns9-ur1o7GAVN-WZiD5dBomckublHAbMZUz5LBZ6wgTGM"/>
</div>
<div className="flex justify-between items-start">
<div>
<h3 className="text-xl font-serif text-primary mb-1">Varanasi Lacquer Bangles</h3>
<p className="text-on-surface-variant body-md italic">Set of 12, Traditional patterns</p>
</div>
<span className="text-lg font-body font-light">₹18,500</span>
</div>
</div>
</div>
{/*  Load More Section  */}
<div className="flex flex-col items-center justify-center py-32 border-t border-outline-variant/20 mt-24">
<span className="text-label text-[10px] mb-8">Displaying 7 of 48 Archive Pieces</span>
<button className="px-12 py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary text-label text-sm tracking-widest transition-transform active:scale-95">
                Discover More
            </button>
</div>
</div>
</main>
      <Footer />
    </>
  );
};

export default Accessories;
