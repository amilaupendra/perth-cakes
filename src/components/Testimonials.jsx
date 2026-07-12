const reviews = [
  { name: "Sarah J.", location: "Fremantle", text: "The most beautiful and delicious wedding cake I've ever seen! Everyone was raving about it." },
  { name: "Mark T.", location: "Subiaco", text: "Ordered a custom novelty cake for my son's 5th birthday. Looked incredible and tasted even better!" },
  { name: "Emma L.", location: "Joondalup", text: "The vegan cupcakes were a hit at our office party. Nobody could believe they were dairy-free." },
];

export default function Testimonials() {
  return (
    <section className="container mx-auto px-4 py-16 bg-primary/5 rounded-[3rem]">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-secondary mb-4">Sweet Words</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-primary/10 relative">
            <div className="text-primary text-4xl font-serif absolute top-4 left-6 opacity-20">"</div>
            <p className="text-gray-700 italic mb-6 relative z-10">"{review.text}"</p>
            <div>
              <p className="font-bold text-secondary">{review.name}</p>
              <p className="text-sm text-gray-500">{review.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
