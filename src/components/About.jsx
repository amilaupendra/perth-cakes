export default function About() {
  return (
    <section id="about" className="bg-primary/5 py-24 scroll-mt-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <div className="aspect-square bg-white rounded-[2rem] shadow-xl p-4 transform rotate-3 relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=80" 
              alt="Artisan baker decorating a cake" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl font-serif font-bold text-secondary">
            Baked with Love in Perth
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Welcome to Sugar & Bloom, where we believe every celebration deserves a centerpiece that tastes as incredible as it looks. Based right here in Perth, we specialize in bespoke cakes for weddings, birthdays, and special moments.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We use only the finest local ingredients, crafting each layer from scratch to ensure your cake is nothing short of perfection. Whether you're in Fremantle, Joondalup, or the CBD, we bring a touch of artisanal sweetness to your event.
          </p>
        </div>
      </div>
    </section>
  );
}
