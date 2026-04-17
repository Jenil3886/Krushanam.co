
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const ArtisanCooperatives = () => {
  return (
    <>
      <TopNavBar />
      <main className="pt-24">
{/*  Hero Section  */}
<section className="relative h-[819px] flex items-center justify-center overflow-hidden bg-surface-container-high">
<div className="absolute inset-0">
<img className="w-full h-full object-cover opacity-60" data-alt="Close-up of skilled hands weaving intricate silk threads on a traditional wooden loom in a sun-drenched workshop in Varanasi" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3FbxevahWi65fe5S4KUAJZyXuiPbYEh5DnJbqea77yXA1HRNiPlHwAu9orwLtld2F8h6vGlWQUCOw3scj9AWoNYAGLrA2luhLNST7XdnmbV3WQsbdX9ZUlYDX6zbjGVgTIjlL2u_hEzXQtV04FzL2j8sxlcNXXsEHiLjqA6-gQYbriPuDaDM--oUg7w_6ZfcbJ3Jkr0wYfQNgjUY_LF6kKuhx2qFg7x1Ka9YHLF6U5ja4l5Q_EFoUzqzcGQusxWbzOLXz7z-vINoq"/>
</div>
<div className="relative z-10 text-center px-6">
<h1 className="text-[3.5rem] font-headline text-primary mb-6 leading-tight max-w-4xl mx-auto">The Hands That <br/>Weave Our Story</h1>
<p className="font-label text-xs uppercase tracking-[0.4em] text-secondary">Exploring Our Artisan Cooperatives</p>
</div>
</section>
{/*  Mission Statement  */}
<section className="py-32 bg-surface">
<div className="site-container grid grid-cols-1 md:grid-cols-12 gap-12">
<div className="md:col-span-5">
<h2 className="text-headline-md font-headline text-primary mb-8">Preserving the Tactile Richness of Heritage.</h2>
</div>
<div className="md:col-span-7">
<p className="text-body-md text-on-surface-variant leading-relaxed mb-6">
                        At Heritage Atelier, our garments are more than just attire; they are a living archive of Indian craftsmanship. We partner with cooperatives across the subcontinent, ensuring that ancient techniques are not just preserved, but allowed to flourish in a modern context. 
                    </p>
<p className="text-body-md text-on-surface-variant leading-relaxed">
                        By working directly with master weavers, we eliminate intermediaries, providing fair wages, medical support, and a sustainable future for over 450 artisan families.
                    </p>
</div>
</div>
</section>
{/*  Regions & Cooperatives (Bento Style)  */}
<section className="py-24 bg-surface-container-low">
<div className="site-container">
<div className="mb-20">
<h3 className="font-label text-xs uppercase tracking-widest text-secondary mb-4">Regional Anchors</h3>
<div className="h-px w-24 bg-secondary/30"></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-12 gap-8">
{/*  Banaras  */}
<div className="md:col-span-8 group cursor-pointer relative overflow-hidden bg-surface-container-lowest">
<div className="aspect-[16/9] overflow-hidden">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Wide shot of the Ganges river in Varanasi at dawn with soft orange light hitting the ghats and temples" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYL-0uinUJ5pySW0lVpMIJkGdeTyuV-jWw3WPEpILRHSVNGodTRHgfAySzx4ryHJ6_sqajZNf6hkY0QLi7qGrVH3rq3CDQ4c7q_SMF-IV7AZ_qSX2gEqlJipQ_GSkJM6LyCrEKhBxUUR81YIfQ9X-VllrcZR5wgqYyHSFtNRLPffqOwxrZyidBjw3u3lIaVaWfcM34VD8Xjbcn0CUmu3zCCL9NrrrL4tJreVt0yMsvNG7GYay1dXYVWAHVcc1ce0mjJNeZyduFmezm"/>
</div>
<div className="p-8 flex justify-between items-end">
<div>
<h4 className="font-headline text-2xl text-primary mb-2">Banaras, Uttar Pradesh</h4>
<p className="font-body text-sm text-on-surface-variant">Mastery of Zari and intricate floral motifs.</p>
</div>
<span className="font-label text-[10px] uppercase tracking-widest text-secondary border-b border-secondary/20 pb-1">32 Weavers</span>
</div>
</div>
{/*  Kanchipuram  */}
<div className="md:col-span-4 group cursor-pointer bg-surface-container-lowest">
<div className="aspect-[4/5] overflow-hidden">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Close-up of vibrant gold and crimson Kanchipuram silk fabric with temple border patterns" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJYPOSkEh0c1v5LGPqDr5l6upuHLqxWBba7stNWqW8bVe_w5o27aff5iqrZ53iR9cYwwXF02KjHVHYhTJuKqYAuvTUbgJoyGXrN0vc85cQ1VSY6VJ09qjSz1uMRTcUflNNUp_UwsmO0ODSkEyosppBf__93jwe17DTtDqtdumSl7WJCclrKs0zkqlYPHsL8wfcwmTAnPu4KFIdCuLKmiJKTSIE4XWgjeIVEUMmllzpoMKaDZE4YRueq751q7g3uVcmQ3gj-xNNX0TU"/>
</div>
<div className="p-8">
<h4 className="font-headline text-2xl text-primary mb-2">Kanchipuram</h4>
<p className="font-body text-sm text-on-surface-variant">The architectural weight of Mulberry silk.</p>
</div>
</div>
{/*  Maheshwar  */}
<div className="md:col-span-4 group cursor-pointer bg-surface-container-lowest">
<div className="aspect-[1/1] overflow-hidden">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Artisan hand-spinning fine cotton thread on a wooden charkha in a rustic courtyard setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYxtZD3jXT3LNAuWGxwnTTxIZATq53uVO14fr1IQd6HgQSGsKM_eI6xizNzPQa97FZMpBw8kwLFMxuZLIEOs5PaNp5jWamtgYoi6mmpqLbh4NzKjg8uSRz4wMo4dgR9iSKcMS8aHPiic-nYvxA4Zud6b54A-mPYyCS3dBbVBIEqje5zrpDKLZWXG63nIV7NMLI1JLfqOzhNNnzBFJktLq5wEJNcxwputU6swlNjfY1tH5rWcvtxLTb2r8kYhAhMtBCPIDKccB-ZkJK"/>
</div>
<div className="p-8">
<h4 className="font-headline text-2xl text-primary mb-2">Maheshwar</h4>
<p className="font-body text-sm text-on-surface-variant">Gossamer-light cotton-silk blends.</p>
</div>
</div>
{/*  Map Overlay Section  */}
<div className="md:col-span-8 bg-primary text-on-primary flex items-center justify-center p-12 relative overflow-hidden">
<div className="absolute inset-0 opacity-10">
<img className="w-full h-full object-cover" data-alt="Minimalist abstract map of India highlighting textile regions with golden dots on a dark parchment background" data-location="India" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAky-zpySQk_SCcOWs_1dAx3KSnO7_IEymtx13TdHZ6ok9sqQnjITP6HJFGRkp7uhXsHGgWEIrb3g7j-jkQ-iqGm1l-7OnkH29ZlrHI1D04gOO4v8DoJA0kiawkPQpHMK2wEYRHj9Qe4IEBkH3yelEpAvum_Qfp4hT1aYuklHeGSe7O98Tab70G5l59-RNqHS_AGK_T8rAbUp-StReGbtZM2Htr9sUVm-wvW6Nt9zp3BKCsopF2c_-FjEQ3QlNCh6Hdc2DkNh4ifsPO"/>
</div>
<div className="relative z-10 text-center max-w-lg">
<span className="material-symbols-outlined text-4xl mb-4 text-secondary">explore</span>
<h4 className="font-headline text-3xl mb-6">Explore the Map</h4>
<p className="font-body text-sm opacity-80 mb-8 leading-relaxed">Trace the origins of every thread. Our interactive cooperative map allows you to see exactly where your garment was crafted.</p>
<button className="bg-gradient-to-r from-primary to-primary-container border border-outline-variant/30 px-8 py-3 font-label text-[10px] uppercase tracking-widest hover:opacity-90 transition-all">View Interactive Map</button>
</div>
</div>
</div>
</div>
</section>
{/*  Artisan Profile  */}
<section className="py-32 bg-surface">
<div className="site-container">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
<div className="relative">
<div className="aspect-[3/4] bg-surface-container-high overflow-hidden">
<img className="w-full h-full object-cover" data-alt="Portrait of an elderly master weaver with silver hair and a warm smile, wearing traditional Indian attire in his workshop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfiNC_4MQqGamU-VF4wI-hbH9E-B5m2TrVGQ4XK9ve9ld0ECph58_Qaa5dkKYIr5RihZv4dj6ykDEwC3RCBz5MyGyGuiMUaz9xdAn8onXo7Ije_iQybYXWv6jBxgFNzg0bYyGTk_f4B7hbUu4wePSl1IAzqvMA-kvNNtGt2E90hDNT_ytX9yoapGh5v0gHZcf7YNLoFJ2sEyJLz2-9-nrynJhvcSNEF6tBwD4-Y1NYg5pbQfNNK96A3dJtz_rm1-an5seUhmIt4mPN"/>
</div>
<div className="absolute -bottom-12 -right-12 w-64 h-64 border-8 border-surface p-4 bg-surface-container-low hidden md:block">
<img className="w-full h-full object-cover" data-alt="Detailed close-up of fingers tying a tiny knot in a complex silk weaving pattern" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnj3q6Brh-6sXvHbSV3QXK8LF2RDnmDRThAVtt47TH76a8UfF76bk8OPdvz5NoIZmGkE6UCOF2Ox-HlxfWbX-hyuBgn8bpbEiQZDnWnos9TLpbkwfVvFCbjv7y2W5c6qxboPrc1MGe53Hnt7y6pekC5g5jfI-ce46g4m8dymdI5te4KTSB7GOPgNcS6BOo2yqZ0v5bnI-UwW4Loym_aPSXF7sJ6C542ektW1vRfon4vGqguvaRRLDvMRlLvnAxiZ7caYF799I9GZpd"/>
</div>
</div>
<div>
<span className="font-label text-xs uppercase tracking-widest text-secondary mb-4 block">Artisan Spotlight</span>
<h3 className="font-headline text-4xl text-primary mb-8">Meet Master Kabir</h3>
<p className="text-body-md text-on-surface-variant leading-loose mb-8">
                            A fourth-generation weaver from the Varanasi cluster, Kabir specializes in the 'Kadhwa' technique—an arduous process where each motif is woven individually into the fabric. A single saree can take him and his apprentice up to four months to complete. "The loom is our prayer," he says, "each thread is a word spoken to the future."
                        </p>
<div className="flex items-center gap-12">
<div>
<div className="text-primary font-headline text-2xl">40+</div>
<div className="font-label text-[10px] uppercase tracking-tighter text-on-surface-variant">Years of Craft</div>
</div>
<div>
<div className="text-primary font-headline text-2xl">12</div>
<div className="font-label text-[10px] uppercase tracking-tighter text-on-surface-variant">Apprentices Trained</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/*  Impact Stories  */}
<section className="py-24 bg-surface-container-high">
<div className="site-container">
<div className="text-center mb-20">
<h2 className="font-headline text-3xl text-primary">The Impact of Choice</h2>
<p className="font-body text-sm text-on-surface-variant mt-4">Every purchase contributes to a sustainable ecosystem.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-12">
<div className="p-10 bg-surface border-t-2 border-secondary/20">
<span className="material-symbols-outlined text-secondary mb-6">school</span>
<h5 className="font-headline text-xl text-primary mb-4">Education Initiatives</h5>
<p className="text-body-md text-on-surface-variant">Supporting 120 children of our weaving communities with full educational scholarships and digital literacy programs.</p>
</div>
<div className="p-10 bg-surface border-t-2 border-secondary/20">
<span className="material-symbols-outlined text-secondary mb-6">eco</span>
<h5 className="font-headline text-xl text-primary mb-4">Eco-Conscious Dyeing</h5>
<p className="text-body-md text-on-surface-variant">Implementing solar-powered water filtration systems in 4 villages to ensure zero-waste chemical runoff from dyeing pits.</p>
</div>
<div className="p-10 bg-surface border-t-2 border-secondary/20">
<span className="material-symbols-outlined text-secondary mb-6">health_and_safety</span>
<h5 className="font-headline text-xl text-primary mb-4">Healthcare Access</h5>
<p className="text-body-md text-on-surface-variant">Bi-annual health camps and permanent insurance coverage for every artisan and their immediate family members.</p>
</div>
</div>
</div>
</section>
{/*  Newsletter / CTA  */}
<section className="site-container py-32 text-center">
<div className="max-w-2xl mx-auto">
<h3 className="font-headline text-2xl text-primary mb-4">Follow the Journey</h3>
<p className="text-body-md text-on-surface-variant mb-10">Sign up for our quarterly 'Atelier Journal'—stories from the loom and early access to archive drops.</p>
<div className="flex border-b border-primary/20 pb-2">
<input className="bg-transparent border-none focus:ring-0 w-full font-label text-xs uppercase tracking-widest placeholder:text-stone-400" placeholder="YOUR EMAIL ADDRESS" type="email"/>
<button className="font-label text-xs uppercase tracking-widest text-primary font-bold px-4">Subscribe</button>
</div>
</div>
</section>
</main>
      <Footer />
    </>
  );
};

export default ArtisanCooperatives;
