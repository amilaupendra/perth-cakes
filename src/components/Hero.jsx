import Link from "next/link";

export default function Hero() {
  return (
    <section className="container mx-auto px-4 pt-12 pb-12 md:pt-24 md:pb-24 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 space-y-6">
        <h1 className="text-5xl md:text-7xl font-serif font-extrabold text-foreground leading-tight">
          Bespoke <span className="text-primary">Cakes</span> for Perth's Best
          Moments.
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-lg">
          Custom wedding cakes, birthday treats, and artisanal desserts
          handcrafted in Perth, Western Australia.
        </p>
        <div className="flex gap-4 pt-4 flex-wrap">
          <Link
            href="#contact"
            className="px-8 py-3 bg-secondary text-white font-medium rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:-translate-y-1"
          >
            Get a Quote
          </Link>
          <Link
            href="#menu"
            className="px-8 py-3 bg-white text-secondary border border-secondary font-medium rounded-full hover:bg-gray-50 transition-all"
          >
            View Menu
          </Link>
        </div>
      </div>
      <div className="flex-1 w-full max-w-lg relative">
        <div className="aspect-[4/5] md:aspect-square bg-gray-100 rounded-[2rem] overflow-hidden shadow-2xl relative">
          <img
            src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=436&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Beautiful floral wedding cake"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
