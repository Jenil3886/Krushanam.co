import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import TopNavBar from '../components/TopNavBar';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../utils/format';

const FusionCollection = () => {
  const { products, addToCart, toggleWishlist, wishlist } = useShop();
  const fusionProducts = products.filter((product) => product.category === 'fusion');
  const [selectedFabric, setSelectedFabric] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [selectedSize, setSelectedSize] = useState('All');

  const filteredProducts = useMemo(
    () =>
      fusionProducts.filter((product) => {
        const matchesFabric = selectedFabric === 'All' || product.fabric === selectedFabric;
        const matchesColor = selectedColor === 'All' || product.color === selectedColor;
        const matchesSize = selectedSize === 'All' || product.sizes?.includes(selectedSize);
        return matchesFabric && matchesColor && matchesSize;
      }),
    [fusionProducts, selectedColor, selectedFabric, selectedSize],
  );

  return (
    <>
      <TopNavBar />
      <main className="min-h-screen">
        <section className="site-container py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-7">
            <h1 className="serif-display text-5xl md:text-8xl leading-none tracking-tight text-primary mb-8">
              The Modern <br /> <span className="italic font-normal">Synthesis</span>
            </h1>
            <p className="text-on-surface-variant max-w-xl text-lg font-light leading-relaxed">
              Bridging traditional hand-looms with contemporary structuralism. Discover corsetry in silk, architectural drapes, and the redefined silhouette of heritage.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex justify-between items-center py-4 border-b border-outline-variant/20">
              <span className="font-label text-xs uppercase tracking-widest opacity-60">Collection</span>
              <span className="font-label text-xs uppercase tracking-widest">Fusion Atelier '24</span>
            </div>
            <div className="flex justify-between items-center py-4 border-b border-outline-variant/20">
              <span className="font-label text-xs uppercase tracking-widest opacity-60">Live Inventory</span>
              <span className="font-label text-xs uppercase tracking-widest text-secondary">{filteredProducts.length} looks</span>
            </div>
          </div>
        </section>

        <section className="sticky top-[80px] z-40 bg-surface/90 backdrop-blur-md py-6 border-y border-outline-variant/10">
          <div className="site-container flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-wrap items-center gap-6">
              <select className="bg-transparent border border-outline-variant/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em]" onChange={(event) => setSelectedSize(event.target.value)} value={selectedSize}>
                <option value="All">All Sizes</option>
                {['XS', 'S', 'M', 'L'].map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
              <select className="bg-transparent border border-outline-variant/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em]" onChange={(event) => setSelectedFabric(event.target.value)} value={selectedFabric}>
                <option value="All">All Fabrics</option>
                {Array.from(new Set(fusionProducts.map((product) => product.fabric))).map((fabric) => <option key={fabric} value={fabric}>{fabric}</option>)}
              </select>
              <select className="bg-transparent border border-outline-variant/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em]" onChange={(event) => setSelectedColor(event.target.value)} value={selectedColor}>
                <option value="All">All Palettes</option>
                {Array.from(new Set(fusionProducts.map((product) => product.color))).map((color) => <option key={color} value={color}>{color}</option>)}
              </select>
            </div>
            <button className="font-label text-[10px] uppercase tracking-[0.2em] border-b border-primary" onClick={() => {
              setSelectedColor('All');
              setSelectedFabric('All');
              setSelectedSize('All');
            }} type="button">
              Reset Filters
            </button>
          </div>
        </section>

        <section className="site-container py-12">
          {filteredProducts.length > 0 ? (
            <div className="space-y-16">
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                {filteredProducts[0] ? (
                  <article className="xl:col-span-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] bg-surface-container-low overflow-hidden" key={filteredProducts[0].id}>
                    <Link className="relative min-h-[28rem] lg:min-h-[42rem] overflow-hidden" to={`/product?id=${filteredProducts[0].id}`}>
                      <img alt={filteredProducts[0].name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" src={filteredProducts[0].image} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1208]/45 via-transparent to-transparent"></div>
                      {filteredProducts[0].badge ? (
                        <div className="absolute left-6 top-6">
                          <span className="bg-secondary text-on-secondary px-3 py-1 text-[9px] uppercase tracking-widest">{filteredProducts[0].badge}</span>
                        </div>
                      ) : null}
                    </Link>
                    <div className="flex flex-col justify-between p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-outline-variant/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.45),rgba(255,255,255,0.9))]">
                      <div>
                        <span className="font-label text-[10px] uppercase tracking-[0.35em] text-secondary block mb-5">Featured Look</span>
                        <h2 className="font-headline text-3xl lg:text-5xl text-primary leading-[1.05] mb-5">{filteredProducts[0].name}</h2>
                        <p className="text-on-surface-variant text-base leading-relaxed mb-8">{filteredProducts[0].description}</p>
                        <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/10 pt-6">
                          <div>
                            <p className="font-label text-[10px] uppercase tracking-[0.25em] text-on-surface-variant/60 mb-2">Fabric</p>
                            <p className="text-sm text-on-surface">{filteredProducts[0].fabric}</p>
                          </div>
                          <div>
                            <p className="font-label text-[10px] uppercase tracking-[0.25em] text-on-surface-variant/60 mb-2">Palette</p>
                            <p className="text-sm text-on-surface">{filteredProducts[0].color}</p>
                          </div>
                        </div>
                      </div>
                      <div className="pt-10">
                        <div className="flex items-end justify-between gap-6 mb-6">
                          <div>
                            <p className="font-label text-[10px] uppercase tracking-[0.25em] text-on-surface-variant/60 mb-2">Starting At</p>
                            <p className="font-headline text-2xl text-primary">{formatCurrency(filteredProducts[0].price)}</p>
                          </div>
                          <button className="rounded-full bg-surface px-3 py-3 shadow-sm" onClick={() => toggleWishlist(filteredProducts[0].id)} type="button">
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: wishlist.includes(filteredProducts[0].id) ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                          </button>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Link className="bg-primary text-on-primary px-8 py-4 text-[10px] uppercase tracking-[0.28em] text-center" to={`/product?id=${filteredProducts[0].id}`}>
                            Open Look
                          </Link>
                          <button className="border border-primary/20 px-8 py-4 text-[10px] uppercase tracking-[0.28em] text-primary hover:bg-primary hover:text-on-primary transition-colors" onClick={() => addToCart(filteredProducts[0].id, filteredProducts[0].sizes?.[0])} type="button">
                            Add to Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ) : null}

                <div className="xl:col-span-4 space-y-6">
                  {filteredProducts.slice(1, 3).map((product, index) => (
                    <article className={`grid grid-cols-[8rem_minmax(0,1fr)] gap-5 items-center bg-surface-container-low p-4 ${index === 1 ? 'xl:translate-x-6' : ''}`} key={product.id}>
                      <Link className="aspect-[3/4] overflow-hidden bg-surface" to={`/product?id=${product.id}`}>
                        <img alt={product.name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" src={product.image} />
                      </Link>
                      <div className="min-w-0">
                        <p className="font-label text-[10px] uppercase tracking-[0.25em] text-on-surface-variant/60 mb-2">{product.collectionLabel}</p>
                        <h3 className="font-headline text-xl text-primary leading-tight mb-2">{product.name}</h3>
                        <p className="text-sm text-on-surface-variant mb-4">{product.subtitle}</p>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-headline text-lg text-primary">{formatCurrency(product.price)}</span>
                          <button className="text-[10px] uppercase tracking-[0.24em] text-secondary border-b border-secondary/30 pb-1" onClick={() => addToCart(product.id, product.sizes?.[0])} type="button">
                            Quick Add
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}

                  <div className="bg-primary text-on-primary p-6 xl:ml-12">
                    <p className="font-label text-[10px] uppercase tracking-[0.35em] text-white/60 mb-4">Atelier Note</p>
                    <p className="font-headline text-2xl leading-tight mb-4">Sculpted silhouettes, softer movement.</p>
                    <p className="text-sm text-white/75 leading-relaxed">
                      The fusion edit pairs handloom memory with cleaner construction, so each look feels ceremonial but sharply modern.
                    </p>
                  </div>
                </div>
              </div>

              {filteredProducts.length > 3 ? (
                <div className={`gap-8 ${
                  filteredProducts.slice(3).length === 1
                    ? 'max-w-xl mx-auto'
                    : filteredProducts.slice(3).length === 2
                      ? 'grid grid-cols-1 md:grid-cols-2 max-w-5xl'
                      : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                }`}>
                  {filteredProducts.slice(3).map((product, index) => (
                    <article className={`group ${
                      filteredProducts.slice(3).length > 2 && index % 3 === 1 ? 'xl:translate-y-10' : ''
                    }`} key={product.id}>
                      <Link className="block relative overflow-hidden bg-surface-container-low aspect-[4/5] mb-5" to={`/product?id=${product.id}`}>
                        <img alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src={product.image} />
                        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
                          <div className="flex gap-3">
                            <button className="bg-white text-primary px-4 py-3 text-[10px] uppercase tracking-[0.24em]" onClick={(event) => {
                              event.preventDefault();
                              addToCart(product.id, product.sizes?.[0]);
                            }} type="button">
                              Add
                            </button>
                            <button className="border border-white/40 bg-white/10 px-4 py-3 text-[10px] uppercase tracking-[0.24em] text-white" onClick={(event) => {
                              event.preventDefault();
                              toggleWishlist(product.id);
                            }} type="button">
                              Save
                            </button>
                          </div>
                        </div>
                      </Link>
                      <div className="flex items-start justify-between gap-6">
                        <div>
                          <h3 className="font-headline text-xl text-primary mb-1">{product.name}</h3>
                          <p className="text-sm text-on-surface-variant">{product.subtitle}</p>
                        </div>
                        <span className="font-headline text-lg text-primary">{formatCurrency(product.price)}</span>
                      </div>
                    </article>
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <div className="py-24 text-center bg-surface-container-low">
              <h2 className="font-headline text-3xl text-primary mb-4">No looks match this edit</h2>
              <p className="text-on-surface-variant mb-8">Try resetting the filters to reopen the full fusion atelier.</p>
              <button className="border border-primary/20 px-8 py-4 text-[10px] uppercase tracking-[0.28em] text-primary" onClick={() => {
                setSelectedColor('All');
                setSelectedFabric('All');
                setSelectedSize('All');
              }} type="button">
                Reset Filters
              </button>
            </div>
          )}
        </section>

        <section className="site-container mt-32 mb-12 py-32 bg-surface-container-high text-center">
          <div className="max-w-2xl mx-auto">
            <span className="font-label text-[10px] uppercase tracking-[0.4em] text-secondary mb-6 block">Join the Atelier</span>
            <h2 className="serif-display text-4xl md:text-5xl text-primary mb-8 italic">Curated updates from the loom</h2>
            <div className="flex flex-col md:flex-row gap-0 border-b border-primary/30">
              <input className="flex-grow bg-transparent border-none focus:ring-0 font-label text-xs tracking-widest py-4" placeholder="YOUR EMAIL" type="email" />
              <button className="font-label text-xs uppercase tracking-widest text-primary font-bold py-4 px-6 hover:bg-primary hover:text-on-primary transition-colors" type="button">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default FusionCollection;
