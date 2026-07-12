export default function Gallery() {
  const galleryImages = [
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1508737804141-4c3b688e2546?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1608790672275-309c02d888ff?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1631397831385-b6023fd545ac?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  return (
    <section id="gallery" className="container mx-auto px-4 py-16 scroll-mt-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-secondary mb-4">
          A Taste of Our Work
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Browse some of our favorite recent creations for Perth locals.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {galleryImages.map((src, i) => (
          <div
            key={i}
            className="group aspect-square rounded-2xl overflow-hidden relative bg-gray-100 cursor-pointer shadow-sm hover:shadow-lg transition-all"
          >
            <img
              src={src}
              alt={`Gallery cake ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300 pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}
