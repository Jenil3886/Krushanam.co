import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#ebe8e2] text-[#35060a]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 max-w-screen-2xl mx-auto">
        <div className="md:col-span-1">
          <Link className="text-xl font-serif text-[#35060a] block mb-6" to="/">
            Heritage Atelier
          </Link>
          <p className="font-body text-[0.75rem] leading-relaxed opacity-70 uppercase tracking-wider">
            Redefining Indian luxury through the lens of archival craftsmanship and contemporary architectural minimalism.
          </p>
        </div>
        <div>
          <h4 className="font-label text-[0.75rem] tracking-[0.2em] uppercase font-bold mb-8">The Brand</h4>
          <ul className="space-y-4">
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/story">The Story</Link></li>
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/services">Atelier Services</Link></li>
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/cooperatives">Artisan Cooperatives</Link></li>
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label text-[0.75rem] tracking-[0.2em] uppercase font-bold mb-8">Service</h4>
          <ul className="space-y-4">
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/shipping-and-returns">Shipping &amp; Returns</Link></li>
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/privacy">Privacy Policy</Link></li>
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/privacy">Terms of Use</Link></li>
            <li><Link className="font-label text-[0.75rem] tracking-wide uppercase text-[#1c1c18]/70 hover:text-[#35060a] transition-all" to="/faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label text-[0.75rem] tracking-[0.2em] uppercase font-bold mb-8">Connect</h4>
          <div className="flex gap-6 mb-8">
            <a className="opacity-80 hover:opacity-100 transition-opacity" href="mailto:service@heritage-atelier.com"><span className="material-symbols-outlined">mail</span></a>
            <a className="opacity-80 hover:opacity-100 transition-opacity" href="tel:+911140508000"><span className="material-symbols-outlined">call</span></a>
            <Link className="opacity-80 hover:opacity-100 transition-opacity" to="/contact"><span className="material-symbols-outlined">share</span></Link>
          </div>
          <p className="font-body text-[0.65rem] opacity-50 uppercase tracking-[0.1em]">
            © 2024 Heritage Atelier. Crafted in India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
