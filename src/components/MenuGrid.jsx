const menuItems = [
  {
    id: 1,
    title: "Wedding Cakes",
    desc: "Elegant, multi-tiered masterpieces designed to match your vision perfectly.",
    img: "https://plus.unsplash.com/premium_photo-1675720060105-ba50ca9e21a7?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "Birthday Cakes",
    desc: "Fun, vibrant, and delicious creations for all ages and themes.",
    img: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=400&h=300&q=80",
  },
  {
    id: 3,
    title: "Cupcakes & Mini Desserts",
    desc: "Perfect for sharing. Available in a huge variety of flavors.",
    img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "Custom/Novelty",
    desc: "Sculpted cakes and unique designs that will wow your guests.",
    img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=400&h=300&q=80",
  },
  {
    id: 5,
    title: "Gluten-Free Options",
    desc: "Incredible taste without the gluten. Safe and delicious.",
    img: "https://images.unsplash.com/photo-1723910065922-67b84af65b23?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    title: "Vegan Cakes",
    desc: "Plant-based perfection using premium dairy-free ingredients.",
    img: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?q=80&w=429&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function MenuGrid() {
  return (
    <section id="menu" className="container mx-auto px-4 py-16 scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-secondary mb-4">
          Our Sweet Menu
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          From elegant tiers to bite-sized treats, explore our range of custom
          bakes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group overflow-hidden flex flex-col"
          >
            <div className="h-48 w-full overflow-hidden relative">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex-1">
              <h3 className="text-xl font-bold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
