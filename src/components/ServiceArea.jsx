export default function ServiceArea() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row gap-12 items-center bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-gray-100">
        <div className="flex-1 space-y-6">
          <h2 className="text-4xl font-serif font-bold text-secondary">Delivering Across Perth</h2>
          <p className="text-lg text-gray-700">
            We are proudly based in Perth, Western Australia, and offer delivery across the Perth metropolitan area to ensure your cake arrives in perfect condition.
          </p>
          <ul className="grid grid-cols-2 gap-3 text-gray-700 font-medium">
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> Fremantle</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> Joondalup</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> Subiaco</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> Victoria Park</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> Perth CBD</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> Surrounding Suburbs</li>
          </ul>
        </div>
        <div className="flex-1 w-full aspect-video md:aspect-square bg-gray-100 rounded-3xl relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1550478051-fb1cc633f87b?auto=format&fit=crop&w=800&q=80" 
            alt="Perth Western Australia Skyline" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
