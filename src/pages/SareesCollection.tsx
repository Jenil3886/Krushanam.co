import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import TopNavBar from '../components/TopNavBar';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../utils/format';

const SareesCollection = () => {
  const { products, addToCart, toggleWishlist, wishlist } = useShop();
  const sarees = products.filter((product) => product.category === 'saree');
  const fabrics = Array.from(new Set(sarees.map((product) => product.fabric)));
  const colors = Array.from(new Set(sarees.map((product) => product.color)));
  const [selectedFabric, setSelectedFabric] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredProducts = useMemo(() => {
    const filtered = sarees.filter((product) => {
      const matchesFabric = selectedFabric === 'All' || product.fabric === selectedFabric;
      const matchesColor = selectedColor === 'All' || product.color === selectedColor;
      return matchesFabric && matchesColor;
    });

    if (sortBy === 'price-low') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-high') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [sarees, selectedFabric, selectedColor, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <>
      <TopNavBar />
      <main className="pt-32 pb-20 max-w-screen-2xl mx-auto px-8">
        <header className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 items-end gap-12">
            <div>
              <span className="font-label text-xs tracking-[0.3em] uppercase text-secondary mb-4 block">The Collections</span>
              <h1 className="font-headline text-5xl md:text-7xl text-primary leading-tight">Handwoven Sarees</h1>
            </div>
            <div className="pb-2 space-y-4">
              <p className="font-body text-on-surface-variant max-w-md text-lg leading-relaxed">
                A curated archive of timeless drapes, celebrating the intricate zari work and celestial silk grains of Banaras, Kanchipuram, and Chanderi.
              </p>
              <div className="flex flex-wrap gap-6 text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                <span>{filteredProducts.length} styles available</span>
                <button className="hover:text-primary" onClick={() => setSortBy(sortBy === 'featured' ? 'price-low' : 'featured')} type="button">
                  Sort: {sortBy === 'featured' ? 'Featured' : sortBy === 'price-low' ? 'Price Low to High' : 'Price High to Low'}
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-col md:flex-row gap-12">
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-10">
              <div>
                <h3 className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40 mb-6">Smart Filters</h3>
                <div className="space-y-8">
                  <section>
                    <h4 className="font-label text-xs tracking-widest uppercase mb-4 text-on-surface">Fabric</h4>
                    <ul className="space-y-3 font-body text-sm text-on-surface-variant">
                      <li>
                        <button className={`flex w-full items-center justify-between hover:text-primary transition-colors ${selectedFabric === 'All' ? 'text-primary font-medium' : ''}`} onClick={() => setSelectedFabric('All')} type="button">
                          <span>All Fabrics</span>
                          <span className="text-[10px] opacity-40">{sarees.length}</span>
                        </button>
                      </li>
                      {fabrics.map((fabric) => (
                        <li key={fabric}>
                          <button className={`flex w-full items-center justify-between hover:text-primary transition-colors ${selectedFabric === fabric ? 'text-primary font-medium' : ''}`} onClick={() => setSelectedFabric(fabric)} type="button">
                            <span>{fabric}</span>
                            <span className="text-[10px] opacity-40">{sarees.filter((product) => product.fabric === fabric).length}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h4 className="font-label text-xs tracking-widest uppercase mb-4 text-on-surface">Color Palette</h4>
                    <div className="flex flex-wrap gap-3">
                      <button className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest ${selectedColor === 'All' ? 'border-primary text-primary' : 'border-outline-variant/20 text-on-surface-variant'}`} onClick={() => setSelectedColor('All')} type="button">All</button>
                      {colors.map((color) => (
                        <button className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest ${selectedColor === color ? 'border-primary text-primary' : 'border-outline-variant/20 text-on-surface-variant'}`} key={color} onClick={() => setSelectedColor(color)} type="button">
                          {color}
                        </button>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="font-label text-xs tracking-widest uppercase mb-4 text-on-surface">Sorting</h4>
                    <div className="space-y-2 text-sm text-on-surface-variant">
                      {[
                        ['featured', 'Featured'],
                        ['price-low', 'Price Low to High'],
                        ['price-high', 'Price High to Low'],
                      ].map(([value, label]) => (
                        <button className={`block hover:text-primary ${sortBy === value ? 'text-primary' : ''}`} key={value} onClick={() => setSortBy(value as typeof sortBy)} type="button">
                          {label}
                        </button>
                      ))}
                    </div>
                  </section>
                  <button className="w-full py-4 border border-outline-variant/30 font-label text-[10px] tracking-[0.2em] uppercase hover:bg-on-surface hover:text-surface transition-all duration-300" onClick={() => {
                    setSelectedFabric('All');
                    setSelectedColor('All');
                    setSortBy('featured');
                  }} type="button">Clear All</button>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-grow">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
              {visibleProducts.map((product, index) => (
                <div className={`group ${index % 3 === 2 ? 'lg:mt-12' : ''}`} key={product.id}>
                  <div className="relative overflow-hidden mb-6 aspect-[3/4] bg-surface-container-low">
                    <img alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={product.image} />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <Link className="px-6 py-3 btn-gradient text-on-primary font-label text-[10px] tracking-widest uppercase scale-90 group-hover:scale-100 transition-transform duration-300" to={`/product?id=${product.id}`}>
                        Quick View
                      </Link>
                      <button className="px-4 py-3 border border-white/40 bg-white/10 text-white font-label text-[10px] tracking-widest uppercase" onClick={() => addToCart(product.id, product.sizes?.[0])} type="button">
                        Add
                      </button>
                    </div>
                    <button className="absolute top-4 right-4 rounded-full bg-surface/85 p-2" onClick={() => toggleWishlist(product.id)} type="button">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: wishlist.includes(product.id) ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                    </button>
                    {product.badge ? <div className="absolute top-4 left-4 font-label text-[9px] tracking-widest uppercase bg-surface/90 px-3 py-1 text-secondary">{product.badge}</div> : null}
                  </div>
                  <div className="space-y-1">
                    <p className="font-body text-[10px] tracking-widest uppercase text-on-surface/40">{product.subtitle}</p>
                    <h3 className="font-headline text-lg text-primary">{product.name}</h3>
                    <p className="font-body text-sm font-semibold">{formatCurrency(product.price)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-24 flex flex-col items-center gap-6">
              <p className="font-label text-[10px] tracking-widest text-on-surface/60 uppercase">Showing {visibleProducts.length} of {filteredProducts.length} Items</p>
              <div className="w-48 h-[1px] bg-outline-variant/30 overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${Math.min((visibleProducts.length / Math.max(filteredProducts.length, 1)) * 100, 100)}%` }}></div>
              </div>
              {visibleCount < filteredProducts.length ? (
                <button className="mt-4 flex items-center gap-4 group" onClick={() => setVisibleCount((count) => count + 3)} type="button">
                  <span className="font-label text-xs tracking-[0.3em] uppercase group-hover:text-primary transition-colors">Discover More</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform" data-icon="east">east</span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SareesCollection;
