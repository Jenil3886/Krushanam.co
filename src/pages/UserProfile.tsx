import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import TopNavBar from '../components/TopNavBar';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../utils/format';

const UserProfile = () => {
  const { getProduct, orders, profile, updateProfile, wishlist, products } = useShop();
  const [isEditing, setIsEditing] = useState(false);
  const [draftProfile, setDraftProfile] = useState(profile);
  const wishlistProducts = useMemo(() => products.filter((product) => wishlist.includes(product.id)).slice(0, 4), [products, wishlist]);

  return (
    <>
      <TopNavBar />
      <main className="site-container py-12 md:py-20">
        <header className="mb-16">
          <h1 className="text-5xl md:text-7xl font-headline text-primary mb-4 leading-tight">Your Atelier</h1>
          <p className="text-secondary font-label uppercase tracking-[0.2em] text-sm">Curating Timeless Elegance Since {profile.memberSince}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 bg-surface-container-low p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl font-headline text-primary">Identity</h2>
                <button className="text-xs font-label uppercase tracking-widest text-secondary border-b border-outline-variant hover:border-secondary transition-colors" onClick={() => {
                  if (isEditing) {
                    updateProfile(draftProfile);
                  } else {
                    setDraftProfile(profile);
                  }
                  setIsEditing((value) => !value);
                }} type="button">
                  {isEditing ? 'Save Profile' : 'Edit Profile'}
                </button>
              </div>
              <div className="space-y-8">
                <div>
                  <label className="text-[10px] font-label uppercase tracking-widest text-outline mb-1 block">Legal Name</label>
                  {isEditing ? (
                    <input className="w-full bg-transparent border-b border-outline-variant/30 py-2" onChange={(event) => setDraftProfile({ ...draftProfile, name: event.target.value })} value={draftProfile.name} />
                  ) : (
                    <p className="text-xl font-headline text-on-surface">{profile.name}</p>
                  )}
                </div>
                <div>
                  <label className="text-[10px] font-label uppercase tracking-widest text-outline mb-1 block">Correspondence</label>
                  {isEditing ? (
                    <div className="space-y-2">
                      <input className="w-full bg-transparent border-b border-outline-variant/30 py-2" onChange={(event) => setDraftProfile({ ...draftProfile, email: event.target.value })} value={draftProfile.email} />
                      <input className="w-full bg-transparent border-b border-outline-variant/30 py-2" onChange={(event) => setDraftProfile({ ...draftProfile, phone: event.target.value })} value={draftProfile.phone} />
                    </div>
                  ) : (
                    <>
                      <p className="text-on-surface font-medium">{profile.email}</p>
                      <p className="text-on-surface-variant text-sm mt-1">{profile.phone}</p>
                    </>
                  )}
                </div>
                <div>
                  <label className="text-[10px] font-label uppercase tracking-widest text-outline mb-1 block">Primary Residence</label>
                  {isEditing ? (
                    <textarea className="w-full bg-transparent border border-outline-variant/30 p-3 text-sm" onChange={(event) => setDraftProfile({ ...draftProfile, address: event.target.value })} rows={4} value={draftProfile.address}></textarea>
                  ) : (
                    <p className="text-on-surface-variant text-sm leading-relaxed">{profile.address}</p>
                  )}
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-secondary-container" data-icon="auto_awesome">auto_awesome</span>
                </div>
                <div>
                  <p className="text-xs font-label uppercase tracking-tighter text-on-surface">Gold Member</p>
                  <p className="text-[10px] text-outline">Exclusive Access to Archive Sales</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-8">
            <div className="bg-surface-container-low p-8 md:p-10">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-headline text-primary">The Order Archive</h2>
                <Link className="text-xs font-label uppercase tracking-widest text-secondary hover:translate-x-1 transition-transform" to="/shipping-and-returns">View All History</Link>
              </div>
              <div className="space-y-6">
                {orders.map((order) => {
                  const product = getProduct(order.productId);
                  if (!product) return null;

                  return (
                    <div className="bg-surface p-6 flex flex-col md:flex-row gap-8 items-center border border-outline-variant/10" key={order.id}>
                      <div className="w-32 h-44 flex-shrink-0 bg-surface-container-high relative overflow-hidden">
                        <img alt={product.name} className="w-full h-full object-cover" src={product.image} />
                      </div>
                      <div className="flex-grow flex flex-col justify-between h-full py-2 text-center md:text-left">
                        <div>
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                            <h3 className="text-lg font-headline text-primary">{product.name}</h3>
                            <p className="text-sm font-label text-secondary tracking-widest">ORDER #{order.id}</p>
                          </div>
                          <p className="text-sm text-on-surface-variant font-body">{order.note}</p>
                        </div>
                        <div className="mt-6 flex flex-wrap justify-center md:justify-start items-center gap-6">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${order.status === 'Shipped' ? 'bg-tertiary' : 'bg-secondary'}`}></div>
                            <span className="text-[11px] font-label uppercase tracking-widest text-on-surface">{order.status}</span>
                          </div>
                          <p className="text-[11px] font-label uppercase tracking-widest text-outline">{order.eta}</p>
                          <button className="text-[10px] font-label uppercase tracking-widest text-primary font-bold underline underline-offset-4" type="button">Track Progress</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-surface-container-low p-8 md:p-10">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary" data-icon="architecture">architecture</span>
                <h2 className="text-2xl font-headline text-primary">Couture Profile</h2>
              </div>
              <button className="text-xs font-label uppercase tracking-widest text-secondary hover:underline underline-offset-4" type="button">Update Metrics</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-10 gap-x-6">
              {Object.entries(profile.measurements).map(([label, value]) => (
                <div className="border-l border-outline-variant/30 pl-4" key={label}>
                  <label className="text-[10px] font-label uppercase tracking-widest text-outline mb-1 block">{label}</label>
                  <p className="text-lg font-body font-light">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 p-4 bg-surface-container-high/50 italic text-sm text-on-surface-variant font-serif">
              "Each measurement is verified by our master tailors to ensure the perfect fall of the fabric."
            </div>
          </div>

          <div className="md:col-span-5 bg-primary text-on-primary p-8 md:p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-headline mb-8">Personal Curator</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1" data-icon="palette">palette</span>
                  <div>
                    <h4 className="text-xs font-label uppercase tracking-widest text-on-primary/60 mb-2">Preferred Palette</h4>
                    <div className="flex gap-2">
                      {profile.palette.map((color) => (
                        <div className="w-6 h-6 rounded-full border border-white/20" key={color} style={{ backgroundColor: color }}></div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary mt-1" data-icon="auto_awesome_motion">auto_awesome_motion</span>
                  <div>
                    <h4 className="text-xs font-label uppercase tracking-widest text-on-primary/60 mb-2">Style Narrative</h4>
                    <p className="text-sm font-light leading-relaxed">{profile.styleNarrative}</p>
                  </div>
                </div>
              </div>
            </div>
            <button className="mt-12 silk-button w-full py-4 text-xs font-label uppercase tracking-[0.2em] hover:opacity-90 transition-opacity border border-white/10" type="button">
              Consult with our Couturier
            </button>
          </div>
        </div>

        <section className="mt-24">
          <div className="flex items-end justify-between mb-12">
            <div className="max-w-xl">
              <h2 className="text-3xl font-headline text-primary mb-4">The Wishlist</h2>
              <p className="text-on-surface-variant font-body">Pieces currently being held in your private archive. Quantities are limited for artisanal collections.</p>
            </div>
            <Link className="hidden md:block text-xs font-label uppercase tracking-widest text-secondary group" to="/wishlist">
              Enter Archive
              <span className="material-symbols-outlined align-middle ml-2 group-hover:translate-x-1 transition-transform" data-icon="arrow_right_alt">arrow_right_alt</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {wishlistProducts.map((product, index) => (
              <div className={`space-y-4 ${index % 2 === 1 ? 'mt-8 md:mt-16' : ''}`} key={product.id}>
                <Link className="aspect-[3/4] bg-surface-container-high overflow-hidden group block" to={`/product?id=${product.id}`}>
                  <img alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={product.image} />
                </Link>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-[10px] font-label uppercase tracking-widest text-outline">{product.collectionLabel}</p>
                    <h3 className="text-sm font-headline text-primary mt-1">{product.name}</h3>
                  </div>
                  <p className="text-sm font-body font-semibold">{formatCurrency(product.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default UserProfile;
