import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import TopNavBar from '../components/TopNavBar';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../utils/format';

const YourBag = () => {
  const { cart, cartSubtotal, getProduct, profile, removeFromCart, updateCartQuantity } = useShop();
  const taxes = Math.round(cartSubtotal * 0.12);
  const total = cartSubtotal + taxes;

  return (
    <>
      <TopNavBar />
      <main className="site-container py-16 min-h-screen">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-primary mb-2 tracking-tight">Your Atelier Selection</h1>
          <p className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant/70">Cart Inventory ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</p>
        </div>
        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-8 space-y-12">
              <div className="flex flex-col space-y-12">
                {cart.map((item) => {
                  const product = getProduct(item.productId);
                  if (!product) return null;

                  return (
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start group" key={`${item.productId}-${item.selectedOption ?? 'default'}`}>
                      <div className="w-full md:w-48 aspect-[3/4] bg-surface-container overflow-hidden rounded-sm relative">
                        <img alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={product.image} />
                      </div>
                      <div className="flex-grow flex flex-col justify-between py-2 space-y-4 md:space-y-0">
                        <div className="flex justify-between items-start gap-6">
                          <div>
                            <h3 className="text-xl md:text-2xl font-serif text-on-surface mb-1">{product.name}</h3>
                            <p className="font-label text-[10px] uppercase tracking-widest text-secondary font-semibold">{product.collectionLabel}</p>
                          </div>
                          <p className="text-xl font-body font-medium text-on-surface">{formatCurrency(product.price * item.quantity)}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm text-on-surface-variant font-light leading-relaxed max-w-md">{product.description}</p>
                          <div className="flex flex-wrap items-center gap-4 py-4">
                            <div className="flex items-center border-b border-outline-variant/40 pb-1">
                              <button className="px-2 hover:text-primary transition-colors" onClick={() => updateCartQuantity(item.productId, item.quantity - 1)} type="button"><span className="material-symbols-outlined text-sm" data-icon="remove">remove</span></button>
                              <span className="px-4 text-sm font-medium w-8 text-center">{String(item.quantity).padStart(2, '0')}</span>
                              <button className="px-2 hover:text-primary transition-colors" onClick={() => updateCartQuantity(item.productId, item.quantity + 1)} type="button"><span className="material-symbols-outlined text-sm" data-icon="add">add</span></button>
                            </div>
                            {item.selectedOption ? <span className="text-[10px] uppercase tracking-widest text-on-surface-variant">{item.selectedOption}</span> : null}
                            <button className="text-[10px] uppercase tracking-widest text-on-surface-variant hover:text-error transition-colors flex items-center gap-1" onClick={() => removeFromCart(item.productId)} type="button">
                              <span className="material-symbols-outlined text-sm" data-icon="delete">delete</span>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="pt-8 border-t border-outline-variant/10">
                <Link className="group flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label text-[10px] uppercase tracking-widest" to="/sarees">
                  <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform" data-icon="arrow_back">arrow_back</span>
                  Continue Exploring the Collection
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 bg-surface-container-high/50 p-10 rounded-sm">
              <h2 className="text-2xl font-serif text-primary mb-8 tracking-wide">Summary</h2>
              <div className="space-y-6">
                <div className="flex justify-between text-sm font-body">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="text-on-surface">{formatCurrency(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="text-on-surface">Complimentary</span>
                </div>
                <div className="flex justify-between text-sm font-body pb-6 border-b border-outline-variant/20">
                  <span className="text-on-surface-variant">Estimated Taxes</span>
                  <span className="text-on-surface">{formatCurrency(taxes)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-4">
                  <span className="text-lg font-serif text-on-surface">Total</span>
                  <span className="text-2xl font-serif text-primary">{formatCurrency(total)}</span>
                </div>
              </div>
              <div className="mt-12 space-y-6">
                <div className="space-y-2">
                  <label className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Deliver to</label>
                  <p className="text-sm font-light text-on-surface">{profile.address}</p>
                  <Link className="text-[10px] uppercase tracking-[0.2em] text-secondary border-b border-secondary/30 pb-0.5 mt-2 inline-block" to="/profile">Change Destination</Link>
                </div>
                <button className="w-full py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-xs uppercase tracking-[0.2em] rounded-sm hover:opacity-90 transition-all duration-300 active:scale-[0.98]" type="button">
                  Proceed to Checkout
                </button>
                <div className="flex items-center justify-center gap-6 pt-4 grayscale opacity-40">
                  <span className="material-symbols-outlined text-2xl" data-icon="verified_user">verified_user</span>
                  <span className="material-symbols-outlined text-2xl" data-icon="workspace_premium">workspace_premium</span>
                  <span className="material-symbols-outlined text-2xl" data-icon="lock">lock</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <section className="py-24 text-center">
            <h2 className="text-3xl font-serif text-primary mb-4">Your bag is empty</h2>
            <p className="text-on-surface-variant mb-8">Add a few heirloom pieces and they will appear here with quantity controls and a live order summary.</p>
            <Link className="inline-block btn-gradient px-8 py-4 text-on-primary font-label text-[10px] uppercase tracking-[0.2em]" to="/sarees">
              Explore Collection
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
};

export default YourBag;
