
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import TopNavBar from '../components/TopNavBar';
import Footer from '../components/Footer';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../utils/format';

const ProductDetails = () => {
  const [searchParams] = useSearchParams();
  const { addToCart, products } = useShop();
  const productId = searchParams.get('id') ?? 'crimson-heirloom';
  const product = products.find((item) => item.id === productId) ?? products[0];
  const sizeOptions = product.sizes ?? ['Standard'];
  const [selectedLength, setSelectedLength] = useState(sizeOptions[0] ?? 'Standard');
  const [selectedCustomization, setSelectedCustomization] = useState('Unstitched');
  const [statusMessage, setStatusMessage] = useState('');
  const customizationOptions = [
    { label: 'Unstitched', icon: 'straighten' },
    { label: 'Standard', icon: 'check_circle' },
    { label: 'Bespoke', icon: 'design_services' },
  ];

  useEffect(() => {
    setSelectedLength(product.sizes?.[0] ?? 'Standard');
    setSelectedCustomization('Unstitched');
    setStatusMessage('');
  }, [product.id, product.sizes]);

  return (
    <>
      <TopNavBar />
      <main className="pt-24 pb-20">
        {/* Breadcrumbs */}
        <div className="max-w-screen-2xl mx-auto px-8 py-4">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/60">
            <Link to="/sarees">Collection</Link>
            <span className="material-symbols-outlined text-[12px]">chevron_right</span>
            <Link to={product.category === 'fusion' ? '/fusion' : '/archive'}>{product.subtitle}</Link>
            <span className="material-symbols-outlined text-[12px]">chevron_right</span>
            <span className="text-on-surface">{product.name}</span>
          </nav>
        </div>

        {/* Product Hero Section */}
        <section className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Gallery: Asymmetrical Editorial Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 h-fit">
            <div className="col-span-2 overflow-hidden bg-surface-container-low group cursor-zoom-in">
              <img className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105" src={product.image} alt={product.name} />
            </div>
            <div className="overflow-hidden bg-surface-container-low">
              <img className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZC92AZ1Pc_l007vY8-INwy9vijtobN-dFb-1FZwPE78L7GFgwdOioFCyUFTx5Zj3ijwgRbSxb_ZDZTWv1tv_rQ-e45Nzeb1dNRTM2vZ-JZNhdyob0IvueXcr6gU01QQr0n9s4lEh8HNyGClWBiDrRq8-ojjdee0nIVAR_402baMIb-3NkEENIAO-X9txBssDs1_0GwCiLgDai253UiL4hYj_YZ_0Y47Q7mBek_qw7kCwbt4Fx95eIY36ouEEKT0M8o1mJuD7mApnz" alt="Macro close-up shot of hand-woven gold zari" />
            </div>
            <div className="overflow-hidden bg-surface-container-low">
              <img className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzyt0WCExH9Vg1KyftWQMsdOjsp2TaH__IG7sZDfhglyVU6AbrIZ1dI1ay0jSeS-lGKjZMOR4wdIU1A9FWK6zQWUK2KmdlERJGxnayk5NAlQiAn6wqMV12G4lXRiL5EhuOCyF7iRX2IC7x-wjIuus5itV0l9tJL2BmQ0WbUy0XV2SHH7beS305yeRkSb9B7fDVMmjrVvourKQtb-DDHlQLPyQFMtTBZl85V3FSxxViFidBBm67dd_49SWD8U4A1U7gYotRVrJAT0KM" alt="Back detail of the saree drape" />
            </div>
            <div className="col-span-2 overflow-hidden bg-surface-container-low">
              <img className="w-full aspect-[16/9] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATHd-fcZVMRIyn4P8C3YWoHXFFyODI66n-BNHKsqiKlB_vD8h_glR3HgtmN_B8P5ESgIPJjoYvPs2oP61SEGxNe_MJ2R9bXHljZCa5xTcPnQGPJ--w780UIN9921wxlRCL34i4Eu0Da9AfwIabsAHDPn3cu4AkYLn0-qqrtVdFrrTQCBYv03w0V2BvRVfZvDsObe87oU4pTe2THCgnxBpdSs-AQiFAiR1mBGGzAnQo-17rYx8YGWGr3q5UjHKdSG46GOr4Ram_O17D" alt="Artistic side view of the saree pleats" />
            </div>
          </div>

          {/* Product Purchase Actions */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-10">
            <header>
              <p className="text-secondary label-md tracking-[0.3em] uppercase mb-2">{product.collectionLabel}</p>
              <h1 className="text-4xl md:text-5xl font-serif text-on-surface leading-tight mb-4 italic">{product.name}</h1>
              <div className="flex items-end gap-4">
                <span className="text-2xl font-medium tracking-tight text-on-surface">{formatCurrency(product.price)}</span>
                <span className="text-on-surface-variant/60 label-md pb-1">Tax Included</span>
              </div>
            </header>

            <div className="space-y-6">
              <div>
                <span className="label-md tracking-widest text-on-surface-variant/80 uppercase block mb-4">Select Length</span>
                <div className="flex gap-4">
                  {sizeOptions.map((size) => (
                    <button className={`px-6 py-3 text-xs tracking-widest uppercase transition-colors ${selectedLength === size ? 'border border-primary bg-surface-container-lowest font-semibold' : 'border border-outline-variant/30 hover:border-primary'}`} key={size} onClick={() => setSelectedLength(size)} type="button">{size}</button>
                  ))}
                </div>
              </div>
              <div>
                <span className="label-md tracking-widest text-on-surface-variant/80 uppercase block mb-4">Blouse Customization</span>
                <div className="grid grid-cols-3 gap-3">
                  {customizationOptions.map((option) => (
                    <button
                      className={`flex flex-col items-center gap-2 p-3 transition-all group ${
                        selectedCustomization === option.label
                          ? 'border border-secondary bg-surface-container-low'
                          : 'border border-outline-variant/20 hover:border-secondary'
                      }`}
                      key={option.label}
                      onClick={() => setSelectedCustomization(option.label)}
                      type="button"
                    >
                      <span className={`material-symbols-outlined ${selectedCustomization === option.label ? 'text-secondary' : 'text-on-surface-variant/40 group-hover:text-secondary'}`} data-icon={option.icon}>{option.icon}</span>
                      <span className="label-md text-[10px]">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <button className="w-full btn-gradient py-5 text-on-primary label-md tracking-[0.2em] font-bold uppercase transition-transform active:scale-[0.98]" onClick={() => {
                addToCart(product.id, selectedLength);
                setStatusMessage(`Added to bag: ${product.name} with ${selectedLength}, ${selectedCustomization}.`);
              }} type="button">
                Add to Bag
              </button>
              <button className="w-full border border-outline-variant/30 py-5 text-on-surface label-md tracking-[0.2em] uppercase hover:bg-surface-container-low transition-colors" onClick={() => setStatusMessage('Private viewing request prepared for our concierge team.')} type="button">
                Reserve for Private Viewing
              </button>
              {statusMessage ? <p className="text-sm text-secondary">{statusMessage}</p> : null}
            </div>

            <div className="bg-surface-container-low p-6 space-y-4">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary" data-icon="history_edu">history_edu</span>
                <span className="text-xs uppercase tracking-wider font-semibold">140 Days to Hand-weave</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary" data-icon="verified">verified</span>
                <span className="text-xs uppercase tracking-wider font-semibold">Silk Mark Certified</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary" data-icon="local_shipping">local_shipping</span>
                <span className="text-xs uppercase tracking-wider font-semibold">Complimentary Global Shipping</span>
              </div>
            </div>
          </div>
        </section>

        {/* Product Story Section */}
        <section className="mt-32 bg-surface-container-high py-24">
          <div className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <span className="text-secondary label-md tracking-[0.4em] uppercase">The Heritage Story</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">{product.subtitle}</h2>
              <p className="text-on-surface-variant body-md leading-relaxed max-w-xl">
                {product.description}
                <br/><br/>
                Each order is prepared with atelier finishing, archival packaging, and direct concierge support so the piece feels intentional from purchase to delivery.
              </p>
              <div className="pt-4">
                <button className="text-primary title-sm underline underline-offset-8 hover:text-secondary transition-colors uppercase tracking-widest text-xs font-bold">Explore the weaving process</button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDTyZi_q9vFl2ZQmzH5O3BX9nGExNSfMZ1_J9GW_RL3Jcf-jg7s7Mn15-5YfNyIq-utzO_nUxVClXmUmrjUT0nllUEqbJTNoBpBMFR3neYxf73GAg97YU__84sw-8lmuuPDli9sArETBjcandIxUiCtIvJvwhfVVEIODMT3UCSPhsaSpa43U3o4JoZFdKPvIVaCeDoe6k9byPJrKHyE6kS4iUqlvW0fmERk5JM9XeT1fLnqi6vbJA7gnCWmWa6scTbqkax_qgGWrIb" alt="Elderly master weaver" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-surface p-8 max-w-xs hidden lg:block">
                <span className="text-3xl font-serif text-primary block mb-2 italic">Handloom</span>
                <p className="text-[10px] uppercase tracking-widest leading-loose text-on-surface-variant">Each weave is unique, bearing the slight architectural variations that prove its human touch.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Reviews - Tonal Layering */}
        <section className="py-24 max-w-screen-2xl mx-auto px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-3xl font-serif">Atelier Voices</h2>
              <div className="flex items-center gap-4">
                <div className="flex text-secondary">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
                <span className="label-md text-on-surface-variant">4.9 / 5.0 (28 Reviews)</span>
              </div>
            </div>
            <button className="border border-outline-variant/30 px-10 py-4 text-xs tracking-widest uppercase hover:bg-surface-container-low transition-colors">Write a Reflection</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Review 1 */}
            <div className="space-y-6">
              <div className="h-[1px] w-12 bg-secondary/30"></div>
              <p className="italic text-on-surface body-md leading-relaxed">"The drape is exceptional. I wore it for my daughter's wedding and it felt as light as air despite the heavy zari work. A true heirloom."</p>
              <div>
                <p className="font-bold label-md uppercase tracking-widest">Aditi Sharma</p>
                <p className="text-[10px] text-on-surface-variant/60 uppercase mt-1">Verified Patron • Mumbai</p>
              </div>
            </div>
            {/* Review 2 */}
            <div className="space-y-6">
              <div className="h-[1px] w-12 bg-secondary/30"></div>
              <p className="italic text-on-surface body-md leading-relaxed">"Heritage Atelier provides a service that matches the quality of their sarees. The bespoke blouse fitting was perfect. The gold has a very subtle, sophisticated sheen."</p>
              <div>
                <p className="font-bold label-md uppercase tracking-widest">Priya K.</p>
                <p className="text-[10px] text-on-surface-variant/60 uppercase mt-1">Verified Patron • London</p>
              </div>
            </div>
            {/* Review 3 */}
            <div className="space-y-6">
              <div className="h-[1px] w-12 bg-secondary/30"></div>
              <p className="italic text-on-surface body-md leading-relaxed">"Breathtaking craftsmanship. You can see the dedication of the weaver in every thread. Worth every bit of the wait."</p>
              <div>
                <p className="font-bold label-md uppercase tracking-widest">Meera Reddy</p>
                <p className="text-[10px] text-on-surface-variant/60 uppercase mt-1">Verified Patron • New York</p>
              </div>
            </div>
          </div>
        </section>

        {/* You May Also Love - Recommendation Grid */}
        <section className="py-24 border-t border-transparent bg-surface-container-low/30">
          <div className="max-w-screen-2xl mx-auto px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-serif italic">You May Also Love</h2>
              <div className="flex gap-4">
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant/30 hover:bg-surface transition-colors">
                  <span className="material-symbols-outlined">west</span>
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant/30 hover:bg-surface transition-colors text-secondary">
                  <span className="material-symbols-outlined">east</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => (
                <Link className="group cursor-pointer" key={item.id} to={`/product?id=${item.id}`}>
                  <div className="aspect-[3/4] mb-6 overflow-hidden bg-surface-container-low">
                    <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={item.image} alt={item.name} />
                  </div>
                  <h3 className="title-md font-medium text-on-surface group-hover:text-primary transition-colors">{item.name}</h3>
                  <p className="text-on-surface-variant label-md mt-1 uppercase tracking-widest">{formatCurrency(item.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProductDetails;
