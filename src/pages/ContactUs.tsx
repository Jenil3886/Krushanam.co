
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';

const ContactUs = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <TopNavBar />
      <main className="site-container pt-32 pb-24">
{/*  Hero Section: Editorial Header  */}
<section className="mb-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
<div className="md:col-span-7">
<span className="label-md text-secondary tracking-[0.2em] uppercase font-label mb-4 block">Connect with our Atelier</span>
<h1 className="display-lg text-on-surface font-headline leading-none text-5xl md:text-7xl lg:text-8xl">The Language <br/> of Silk.</h1>
</div>
<div className="md:col-span-5 pb-4">
<p className="body-md text-on-surface-variant max-w-sm leading-relaxed">
                    Our artisans and stylists are at your service to guide you through the tactile richness of our heritage collections. Whether seeking a bespoke ensemble or heritage care advice.
                </p>
</div>
</section>
{/*  Main Interaction: Asymmetric Layout  */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
{/*  Contact Form Area: Recessed Tonal Layering  */}
<div className="lg:col-span-7 order-2 lg:order-1">
<div className="bg-surface-container-low p-8 md:p-16 rounded-sm">
<h2 className="headline-md mb-12 font-headline text-primary">Inquiry Form</h2>
<form className="space-y-12" onSubmit={handleSubmit}>
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
<div className="relative">
<label className="label-md text-on-surface-variant uppercase tracking-widest text-[10px] mb-2 block">Your Name</label>
<input className="w-full bg-transparent border-b border-outline-variant/40 py-3 focus:outline-none focus:border-primary transition-colors font-light text-lg" placeholder="Enter Your Name" required type="text"/>
</div>
<div className="relative">
<label className="label-md text-on-surface-variant uppercase tracking-widest text-[10px] mb-2 block">Email Address</label>
<input className="w-full bg-transparent border-b border-outline-variant/40 py-3 focus:outline-none focus:border-primary transition-colors font-light text-lg" placeholder="Enter Your Gmail" required type="email"/>
</div>
</div>
<div className="relative">
<label className="label-md text-on-surface-variant uppercase tracking-widest text-[10px] mb-2 block">Inquiry Type</label>
<select className="w-full bg-transparent border-b border-outline-variant/40 py-3 focus:outline-none focus:border-primary transition-colors font-light text-lg appearance-none">
<option>Bespoke Consultation</option>
<option>Sizing &amp; Fit</option>
<option>Heritage Preservation</option>
<option>Shipping &amp; Logistics</option>
</select>
</div>
<div className="relative">
<label className="label-md text-on-surface-variant uppercase tracking-widest text-[10px] mb-2 block">Message</label>
<textarea className="w-full bg-transparent border-b border-outline-variant/40 py-3 focus:outline-none focus:border-primary transition-colors font-light text-lg resize-none" placeholder="How may we assist you in your heritage journey?" required rows={4}></textarea>
</div>
<button className="silk-gradient text-on-primary label-md px-12 py-5 uppercase tracking-[0.2em] hover:shadow-xl transition-all duration-500 active:scale-95 flex items-center gap-4" type="submit">
                            Send Message
                            <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
{submitted ? <p className="text-sm text-secondary">Your message has been queued for our concierge team. We will respond within one business day.</p> : null}
</form>
</div>
</div>
{/*  Visual Context & Quick Contact  */}
<div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between">
<div className="mb-12">
<img className="w-full h-[400px] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000" data-alt="Macro detail of traditional Indian gold zari embroidery on deep crimson silk fabric with soft directional studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvpmTcDYFHQgHOE3an8BwJvG8R-O8Z4xy_3-WpcZHYBCz19BA7lh6nCUXN-lLGQ_oPUD5Cd9ws0yTE5__FKBEsxE23VMgkaNxm6cissRfzCHJ1Z2Yq3q_QTH84FH476KlgTI-N0Y7xMjoREJVbGLtapd4WEATrX8NEtE0FHlTjO2gOg0L4IkAqz7rN05Ew9EipqTLc__Jnj0dhsaTA7iuPlg44YHMWg5SkjTsWXkpgC_kj4W3SV5jRATp0xvAj7-ihJQpdJM9qa4IP"/>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-12">
<div>
<h3 className="title-lg font-headline text-secondary mb-4 flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="call">call</span>
                            Concierge
                        </h3>
<p className="body-md text-on-surface-variant">+91 635 119 5084</p>
<p className="body-md text-on-surface-variant">service@krushanam.com</p>
</div>
<div>
<h3 className="title-lg font-headline text-secondary mb-4 flex items-center gap-3">
<span className="material-symbols-outlined" data-icon="schedule">schedule</span>
                            Atelier Hours
                        </h3>
<p className="body-md text-on-surface-variant">Mon – Sat: 10:00 – 19:00 IST</p>
<p className="body-md text-on-surface-variant">Private viewings by appointment only.</p>
</div>
</div>
</div>
</section>
{/*  Showrooms: Bento Grid Style  */}
<section className="mt-40">
<div className="mb-16 flex items-center justify-between border-b border-outline-variant/20 pb-8">
<h2 className="headline-md font-headline">Global Showrooms</h2>
<div className="flex gap-2">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span className="w-2 h-2 rounded-full bg-surface-dim"></span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
{/*  Mumbai Flagship  */}
<div className="group overflow-hidden">
<div className="aspect-video mb-8 overflow-hidden bg-surface-container-highest">
<img className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" data-alt="Modern architectural map graphic highlighting the South Mumbai coastal area with elegant minimalist lines and textures" data-location="Mumbai, India" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZWm2rPkeFTZp0MVQslvRsnIJXo05wFLHJRAHgwZv4ZhT3k18f0r3zT_kp8U18kuMEhcv1T6Qsj2HOvcWKhEf55sUYp03PEhpzhekiYw9vo0BJauiI8CZtN_-41qY2Lq5EpqMn4vAFMdeJKm1f3qGZCck5MUT2iCWNwR65Dj9B-6dDAdP-MxiWij411_eDManowKFosckDbEJj7ijbn70-3eFN-e8Qkb0ecLxfme7PWuGfRr7kfBWtku2UPOq2FmE6Y5PJsMPWhLbM"/>
</div>
<div className="flex flex-col md:flex-row md:justify-between items-start">
<div>
<h4 className="title-lg font-headline mb-2">South Mumbai Flagship</h4>
<p className="body-md text-on-surface-variant">Heritage House, Colaba Causeway</p>
<p className="body-md text-on-surface-variant mb-6">Mumbai, MH 400001</p>
</div>
<a className="text-secondary label-md uppercase tracking-widest border-b border-secondary/0 hover:border-secondary transition-all pb-1 group-hover:translate-x-2 flex items-center gap-2" href="https://maps.google.com/?q=Colaba+Causeway+Mumbai" rel="noreferrer" target="_blank">
                            View on Map <span className="material-symbols-outlined text-[14px]" data-icon="north_east">north_east</span>
</a>
</div>
</div>
{/*  Delhi Studio  */}
<div className="group overflow-hidden">
<div className="aspect-video mb-8 overflow-hidden bg-surface-container-highest">
<img className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105" data-alt="Minimalist urban map showing New Delhi's Mehrauli heritage district with artistic architectural markers" data-location="New Delhi, India" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4Aj55z0rO0DH2mwbqIRcfa2CfScEnMgh62h31ckN-UCIo2yYQACXSjiDPJcm_ClJeG8G6zKnmXxJ4lqkvhA13IH4ni_n2IX_umUVrNPVzZsEB5OF_dT0aTq1Lx2t5LaaGp6jr87qJobOurxYeLdzDgZ0HaHPZLXp5CxJXhh7uWa_fYNIonFWZmY9dLWm6UOA277apGDRBkB0_IQfn9_bM7qXnG36fSzoWU0_4Uz_921kWp0_4d6U4E4Va7YinkdtIPQ04-2UHbf_q"/>
</div>
<div className="flex flex-col md:flex-row md:justify-between items-start">
<div>
<h4 className="title-lg font-headline mb-2">New Delhi Studio</h4>
<p className="body-md text-on-surface-variant">One Style Mile, Mehrauli</p>
<p className="body-md text-on-surface-variant mb-6">New Delhi, DL 110030</p>
</div>
<a className="text-secondary label-md uppercase tracking-widest border-b border-secondary/0 hover:border-secondary transition-all pb-1 group-hover:translate-x-2 flex items-center gap-2" href="https://maps.google.com/?q=Mehrauli+New+Delhi" rel="noreferrer" target="_blank">
                            View on Map <span className="material-symbols-outlined text-[14px]" data-icon="north_east">north_east</span>
</a>
</div>
</div>
</div>
</section>
{/*  Customer Care Micro-Cards  */}
<section className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-12">
<div className="p-10 border border-outline-variant/20 hover:bg-surface-container-low transition-colors duration-500">
<span className="material-symbols-outlined text-secondary mb-6 block text-3xl" data-icon="local_shipping">local_shipping</span>
<h5 className="title-md font-headline mb-4">Shipping Matters</h5>
<p className="body-md text-on-surface-variant mb-6">Complimentary white-glove delivery on all domestic orders and heritage packaging.</p>
<Link className="label-md text-secondary tracking-widest uppercase text-[10px]" to="/shipping-and-returns">Tracking Portal</Link>
</div>
<div className="p-10 border border-outline-variant/20 hover:bg-surface-container-low transition-colors duration-500">
<span className="material-symbols-outlined text-secondary mb-6 block text-3xl" data-icon="verified">verified</span>
<h5 className="title-md font-headline mb-4">Garment Care</h5>
<p className="body-md text-on-surface-variant mb-6">Learn how to preserve the longevity of your hand-loomed textiles for generations.</p>
<Link className="label-md text-secondary tracking-widest uppercase text-[10px]" to="/story">Preservation Guide</Link>
</div>
<div className="p-10 border border-outline-variant/20 hover:bg-surface-container-low transition-colors duration-500">
<span className="material-symbols-outlined text-secondary mb-6 block text-3xl" data-icon="chat_bubble">chat_bubble</span>
<h5 className="title-md font-headline mb-4">Virtual Consult</h5>
<p className="body-md text-on-surface-variant mb-6">Book a 30-minute private styling session with our senior atelier curators.</p>
<a className="label-md text-secondary tracking-widest uppercase text-[10px]" href="mailto:service@heritage-atelier.com?subject=Virtual%20Consultation%20Request">Book a Session</a>
</div>
</section>
</main>
      <Footer />
    </>
  );
};

export default ContactUs;
