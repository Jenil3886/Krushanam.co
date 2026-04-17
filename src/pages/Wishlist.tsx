import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import TopNavBar from '../components/TopNavBar';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../utils/format';

const Wishlist = () => {
  const { wishlist, products, addToCart, toggleWishlist } = useShop();
  const wishlistProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <>
      <TopNavBar />
      <main className="site-container min-h-screen pt-12 pb-24">
        <section className="mb-20">
          <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-primary">Your Collection</h1>
            <p className="text-on-surface-variant font-body text-lg leading-relaxed opacity-80">
              A curated selection of your most coveted pieces. Handcrafted heritage, reserved for your reflection.
            </p>
            <div className="flex items-center gap-4 text-xs font-label uppercase tracking-[0.2em] text-secondary">
              <span>{wishlistProducts.length} Items Saved</span>
              <span className="w-1 h-1 bg-secondary rounded-full"></span>
              <a className="hover:text-primary transition-colors underline underline-offset-4 decoration-secondary/30" href={`mailto:?subject=Heritage%20Atelier%20Wishlist&body=${encodeURIComponent(wishlistProducts.map((product) => `${product.name} - ${formatCurrency(product.price)}`).join('\n'))}`}>
                Share Gallery
              </a>
            </div>
          </div>
        </section>

        {wishlistProducts.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {wishlistProducts.map((product, index) => (
              <article className={`group ${index % 2 === 1 ? 'mt-12 md:mt-0 lg:mt-8' : ''}`} key={product.id}>
                <div className="relative mb-6 overflow-hidden aspect-[3/4] bg-surface-container-low">
                  <Link to={`/product?id=${product.id}`}>
                    <img alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={product.image} />
                  </Link>
                  <button className="absolute top-4 right-4 p-2 bg-surface/80 backdrop-blur-sm rounded-full text-primary hover:text-error transition-colors" onClick={() => toggleWishlist(product.id)} type="button">
                    <span className="material-symbols-outlined fill-icon" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  </button>
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h3 className="text-xl font-serif text-primary">{product.name}</h3>
                      <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">{product.fabric}</p>
                    </div>
                    <span className="text-lg font-body font-medium">{formatCurrency(product.price)}</span>
                  </div>
                  <button className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[10px] uppercase tracking-[0.2em] transition-all duration-300 hover:opacity-90 active:scale-[0.98] rounded-sm" onClick={() => addToCart(product.id, product.sizes?.[0])} type="button">
                    Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="py-24 text-center">
            <h2 className="text-3xl font-serif text-primary mb-4">Your archive is empty</h2>
            <p className="text-on-surface-variant mb-8">Save pieces you love and they will live here for quick access.</p>
            <Link className="inline-block btn-gradient px-8 py-4 text-on-primary font-label text-[10px] uppercase tracking-[0.2em]" to="/sarees">
              Explore Collection
            </Link>
          </section>
        )}

        <div className="mt-40 pt-20 border-t border-primary/5 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-serif text-primary">The Preservationist's Choice</h2>
            <p className="text-on-surface-variant max-w-lg leading-relaxed">Each piece in your wishlist is held within our atelier's virtual vault. We recommend completing your order within 48 hours to ensure the availability of these limited-run handwoven textiles.</p>
            <Link className="inline-block text-xs font-label uppercase tracking-[0.3em] text-secondary border-b border-secondary/40 pb-1 hover:border-secondary transition-all" to="/archive">Explore New Arrivals</Link>
          </div>
          <div className="flex-1 w-full h-80 bg-surface-container-high relative overflow-hidden">
            <img className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000" data-alt="Atmospheric wide shot of an artisan weaving at a traditional loom in a sun-drenched studio with dust motes dancing in the light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqSs-hlg5LFtbYwrl_Cv_mJU5LQtRF0YNrQcQdExYyDpBmlzvjE9B0ddH2-39maJzoVBJOvgg3h-k6cfawE-QL5fhdo1rTOsalsIYIM1-sBhx_cBwH9be2Rb0-WGOLg0ljn4x7_WSNWEuCGsXukmSfvD6VH-g5kWy9yBRnTd5zLVp-7ntl6E424v14xxzSKi8HlYAhV5kFsFrf9qRhVsXWXyGHl0Df4DT_qDl9JIDe7w3Y7jozdDDUkoWBjF5N6b1-wO9Xdo5LkEaE" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-white text-2xl tracking-widest uppercase">The Craft</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Wishlist;
