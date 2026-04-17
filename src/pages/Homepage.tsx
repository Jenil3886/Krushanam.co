import TopNavBar from "../components/TopNavBar";
import Footer from "../components/Footer";
import CategoryTile from "../components/CategoryTile";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";
import { Link } from "react-router-dom";

const categoryTiles = [
  {
    title: "The Drape Story",
    ctaLabel: "Shop Sarees",
    to: "/sarees",
    className: "md:col-span-8",
    imageAlt: "Close-up of intricate gold embroidery on a emerald green silk fabric",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEJennslzCoezW6KAimmUFq41Q6flKoJM0kAdfm1Pb-91CPtm1nrzgc7hqEtcKulh0iMQip1kEcOKOdekXosxN0WShiCGPVIUuQB3AZq1jEosYFFrxS9ZW1w2bHVOeK7ySdDH7jkRfEdBidOqpWvwdd7Yo8bJOElepAVtjd2Bg3WYPmELZ1LIjycmImRY_f4_UbBzwJ_Xjvbp11Sj3WX8T-DhylhC4p8yv0CFJbVDCLoM1-r9WbqqQ63xvHGr08XScrK2WJ2ojqyCq",
  },
  {
    title: "Modern Muse",
    ctaLabel: "Explore Fusion",
    to: "/fusion",
    className: "md:col-span-4",
    imageAlt: "Woman in a modern fusion wear outfit with ethnic prints",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuANLH1g8rOZJEqEcxFdy-PNQ3VKoV3bg166OIHxW8eIPIfUZjnyDt7Xdic1FXJ2nQbNmXRZ6j-457fvr98vYjjueadIhFX6BqiuI1pm3bn-2KYDgtArMuTAjMNPzgmjMg_-CEqjSb4laemap22lmQBwfx4grapiuEHjXDf_nKjYmpIHI9FF3O6UuNJ_NONejEszg9YwJ71_BCsjERi4gCEqFEQuWpOmDe0skSPrYMeRmv85ZQ3v9ExinRaaHS2mUwWpbyRkMbyNmSIu",
  },
  {
    title: "Everyday Luxe",
    ctaLabel: "Shop Kurtis",
    to: "/services",
    className: "md:col-span-4",
    imageAlt: "A collection of designer kurtis hanging in a minimalist luxury boutique",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAKnNkCQoUFgZRghGc1h6f3QBi3j7xE6YW97Ssb9gZDw6NkcqKNhG50jp4_eBa3Hp4xciH1WdTb0noiStcP988EuMRR05ffl1dHP_h0QDgcFMC2rjUariKSwu9BW8Us1f-ptBBuuThk4-qrnbangPoTFjifX7Kngeg-U2gQLQtkkqzp79koCpeBDnnjUFbEz8BDsEJQvLFdR5sXTqrWLzX8moscqwrxLsjCUytmtwWC35WXjLtNxUGHtM-urdEGwstuqrOd7zwCI4Sd",
  },
  {
    title: "Bridal Edit",
    ctaLabel: "The Lehengas",
    to: "/archive",
    className: "md:col-span-8",
    imageAlt: "Grand bridal lehenga with heavy zari work",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCl1OH0aKCkdgLxdDjx31bgpm59lPFx_AbR40plvfBvyGWMm_VdzgypHhKMathgK3MuCKX-T_0m7HLz0ZY0cwJFfn5lDdrwhbFa4sohJuYMiDWBCpO0zsyb1aMxXPVWYXO4ctGr-8YLSyQ-gley_wUK9NlJOXL_eX6YXYJUGOE4xjOOpIpghLSn50Fe1Al7LOnRKOcMQ53P1_tGXii_NW_XHfsKr0P-v3_bXDq7X6E1U93uXZ5Kp4XSRl1IOjFwBhhJmBrDm10px5Jx",
  },
];

const featuredProducts = [
  {
    title: "The Ivory Drape",
    material: "Chanderi Silk",
    price: "₹18,500",
    badgeLabel: "Limited",
    imageAlt: "Modern high-fashion Indian kurti",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpQJwLFp2097FDYdm_LBDd-Utg6Po7mEay6xBLb2v3uuP_wQooWGAhLY1NpoBjwVALnRa_Z0wFocEAhhetTSfFRAlwqDQjpSD8dte2H2NgY3o1knrWliP79q10CAIGdm2gUZ9GfbNxL_pj9Eo4qphL-RnThrYwY0zTE226g9Uews1pP83NNjBAolIrWiAFjP_vN2lVIlZugh-lJh8AjTb4LdgiSVc7niy9fkxiim9D67Rlt55TO_D3ODTdqJMqpYaInvLxJ6a0fkkB",
  },
  {
    title: "Midnight Blooms",
    material: "Banarasi Handloom",
    price: "₹42,000",
    imageAlt: "Deep teal saree with gold floral patterns",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnjr5dTqs4FTHRzjhESC-iPhkkQ-kqT1DR7EwrAnIJMpSk9Wmo-93KKLQLd7utaHMZk-NffvTil3ihN93GoaQ2WIept-Gxmg561iAW_V-5NE1wD5oRB4_8cXP3rrg9hdQ4czs5P7XTQeU4KT47OwqwX_MajOplBpikQuDO5M4wnp2-43mo5twYH9N94LMM3h3OjsTmnJHETkJyQjT7nvILcdsH4q4aQd9U2R6ex3FJ7xbBcCY86o_wQfzXeubAKMiyX-UFXV_sO1R9",
  },
  {
    title: "Royal Vermillion",
    material: "Gota Patti Work",
    price: "₹29,900",
    imageAlt: "Crimson red bridal dupatta",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBM7PQHbca0QrzBaTnsshCkQyR41SbfJ1mFD2EoUsIjgkDHmrJ0fG_L0QaWNHcklrrsOQX04Q_PrA9MsC3nae0WMNzRScYQFHv20hL_gHrhjQ-KH4jWUSM8JEbQz2hFgTOnqMbyMWMAcfPfXbpdMg7gQUlOdlez9yo9y2nsonfQTvw5iJVRa7lAupIH97nZGi2zAtPBVMPWxMyvI-iQ67awu1sOSwvO4vXktaJ_Mw3bmfFU3HVY9kt18GmmV_jfxA-eUfMeQNzR5CyG",
  },
  {
    title: "Golden Hour Muse",
    material: "Organza Fusion",
    price: "₹24,500",
    badgeLabel: "New Arrival",
    badgeClassName: "bg-tertiary-fixed text-on-tertiary-fixed",
    imageAlt: "Champagne gold contemporary lehenga set",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB97y20YHxiHQDogy6d2Ljc5WvXDB7lkW_T_tS8dtpZwQnN1lObgtCduaFkMqTL7wVO0vInAJTnjABZD65Pk6kD2oZA5z1XV4k5Qs1VX9qGvhtJtl_Ly0NxYLwPlOuZY63BvIAkI6pXXsXKsMHxg0x7gON5QLu6a6vqvLA39ml5rqaPRbd-qnaIzmmjFewSYwC5906ugGI9Aj0D0fVknosp1fWBgZ8xuEQxtEZDfWyeZoZKFlG12C1401RG7OOHjuBL8UVKjjg47ybu",
  },
];

const Homepage = () => {
  return (
    <>
      <TopNavBar />
      <main className="pt-0">
        {/* Hero Section */}
        <section className="relative min-h-screen overflow-hidden bg-[#1f0d0f]">
          <div className="absolute inset-0 z-0">
            <img
              className="h-full w-full object-cover object-center"
              alt="Cinematic editorial shot of a woman in a rich burgundy silk saree with gold zari work, standing in a softly lit heritage palace courtyard"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnHaY4Hcau38uu6RmteLEsKOB2E2e-mWRC43AdWv01MKN74KOhqTLwDNGBFL21yyuuOssZlq1s2T2MZF5SymNLjG1xxNrldFLaKWNAReJjYkhNcpKcja2AXhKo7yuYhyx2x_oaUKSzedIttAV9uIWTMVPCxtwSGf7xCnB9K8duZanchhyreX_eIJSGCvZsSNwA4CGQrMESTKOVY24ptc-oElw_C1Mq8Ur-QmKFitKPW0dNqlGXihUqSCXCENG_TFZrvJoF2rs7oatl"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(19,7,8,0.86)_0%,rgba(19,7,8,0.6)_38%,rgba(19,7,8,0.22)_68%,rgba(19,7,8,0.5)_100%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,223,158,0.2),transparent_32%),linear-gradient(180deg,rgba(253,249,243,0)_42%,rgba(253,249,243,0.88)_100%)]"></div>
          </div>
          <div className="relative z-10 flex min-h-screen items-center px-6 pt-28 pb-14 md:px-10 lg:px-16">
            <div className="mx-auto grid w-full max-w-screen-2xl items-end gap-12 lg:grid-cols-[minmax(0,1.15fr)_22rem]">
              <div className="max-w-3xl">
                <span className="mb-6 inline-flex items-center gap-3 text-secondary-fixed">
                  <span className="h-px w-12 bg-secondary-fixed/70"></span>
                  <span className="font-label text-[0.68rem] uppercase tracking-[0.42em]">
                    Autumn Winter 2026
                  </span>
                </span>
                <h1 className="serif-display max-w-4xl text-[3.4rem] leading-[0.95] text-white sm:text-[4.4rem] md:text-[5.5rem] lg:text-[6.4rem]">
                  Draped in heritage,
                  <span className="mt-2 block text-secondary-fixed">
                    designed to linger.
                  </span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 md:text-lg">
                  Hand-finished sarees and occasion silhouettes shaped with
                  archival craft, regal textures, and a quieter kind of luxury.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Link
                    className="hero-primary-cta inline-flex items-center justify-center px-8 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-300 hover:-translate-y-0.5"
                    to="/sarees"
                  >
                    Explore Collection
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center gap-3 px-2 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:text-secondary-fixed"
                    to="/story"
                  >
                    View Lookbook
                    <span className="text-base">01</span>
                  </Link>
                </div>
                <div className="mt-12 grid max-w-2xl gap-4 border-t border-white/12 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="font-serif text-2xl text-white">120+</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/58">
                      Artisan hours per bridal drape
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl text-white">Pure Silk</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/58">
                      Woven textures and zari finishes
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl text-white">Bespoke</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/58">
                      Styling for trousseau and festivities
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex lg:justify-end">
                <div className="hero-floating-panel max-w-xs p-7 text-white">
                  <span className="font-label text-[0.65rem] uppercase tracking-[0.35em] text-secondary-fixed/80">
                    Editor's Note
                  </span>
                  <p className="mt-4 font-serif text-3xl leading-tight">
                    Burgundy zari, palace light, and a silhouette that feels
                    ceremonial.
                  </p>
                  <p className="mt-5 text-sm leading-7 text-white/68">
                    A softer landing with stronger hierarchy, richer contrast,
                    and premium storytelling right above the fold.
                  </p>
                  <div className="mt-8 flex items-center justify-between border-t border-white/12 pt-5 text-[0.72rem] uppercase tracking-[0.22em] text-white/70">
                    <span>Limited Edit</span>
                    <span>Look 04</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Bento Grid */}
        <section className="py-32 px-8 max-w-screen-2xl mx-auto">
          <SectionHeader
            className="mb-20"
            description="Discover the intersection of timeless tradition and contemporary geometry across our signature categories."
            title="Curated Silhouettes"
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-[1000px] md:h-[800px]">
            {categoryTiles.map((tile) => (
              <CategoryTile key={tile.title} {...tile} />
            ))}
          </div>
        </section>

        {/* The Story Section */}
        <section className="bg-surface-container-low py-32 px-8">
          <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 translate-x-4 -translate-y-4">
                <img
                  className="w-full grayscale brightness-90 hover:grayscale-0 transition-all duration-1000"
                  alt="Close up of an elderly artisan hand-weaving silk"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKobUCI_qccxKZPLkNVhOYFT2XNhXHhd6qfdX5g7mybc58ef_NEQ9HrY-wIK_tm845r7qLp_kamP83q4baqqqXJDdsuXU8DJIObU9FsXNJ-rUDsDM3hB0K_wB7NoW2RgwJNb_BHt7PnXfTY6Dilrc27mPcn5KOjpRqhs6sVo-6z0Ycsb9YQ7K9MUotAEvBZokO7vx2aoQ6ByZ919zk4egfgHlFaM8FmXiocaPHd8iB0xy6eK70P1-K6UBR051IsoacWwe81RK7-jBW"
                />
              </div>
              <div className="absolute inset-0 border border-secondary/20 translate-x-[-1.5rem] translate-y-[1.5rem] z-0"></div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-secondary font-label tracking-[0.3em] uppercase text-xs mb-6 block">
                Our Heritage
              </span>
              <h2 className="font-serif text-5xl text-primary mb-8 leading-tight">
                The Art of the Silent Stitch
              </h2>
              <p className="font-body text-on-surface-variant text-lg leading-relaxed mb-8">
                Every garment at Heritage Atelier is a dialogue between the
                hands of our master artisans and the soul of the fabric. We
                preserve centuries-old weaving techniques while re-imagining
                them for the global woman who values both roots and wings.
              </p>
              <p className="font-body text-on-surface-variant/70 italic border-l-2 border-secondary/30 pl-6 mb-10">
                "Luxury is not loud; it is the whispered confidence of
                craftsmanship that lasts a lifetime."
              </p>
              <Link
                className="text-primary font-label text-[0.75rem] tracking-widest uppercase flex items-center group"
                to="/story"
              >
                Discover the Atelier
                <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-32 px-8 max-w-screen-2xl mx-auto">
          <SectionHeader
            actionLabel="View All"
            actionTo="/sarees"
            description="Selected pieces from our recent runway collection."
            title="Archive Favorites"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16">
            {featuredProducts.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </section>

        {/* Newsletter / Minimal Banner */}
        <section className="py-24 px-8 border-t border-outline-variant/10">
          <div className="max-w-screen-md mx-auto text-center">
            <span
              className="material-symbols-outlined text-4xl text-secondary mb-6"
              data-weight="fill"
            >
              mail
            </span>
            <h2 className="font-serif text-4xl text-primary mb-4">
              Join the Inner Circle
            </h2>
            <p className="font-body text-on-surface-variant/70 mb-10">
              Receive early access to seasonal launches and private atelier
              sales.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <div className="flex-grow relative">
                <input
                  className="w-full bg-transparent border-b border-outline-variant/60 focus:border-primary focus:ring-0 py-4 font-body text-sm placeholder:text-on-surface-variant/40 transition-colors focus:outline-none"
                  placeholder="Your Email Address"
                  type="email"
                />
              </div>
              <button className="btn-gradient text-on-primary px-12 py-4 text-[0.75rem] tracking-widest font-bold uppercase rounded-sm whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Homepage;
