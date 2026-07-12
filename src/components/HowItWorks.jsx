const steps = [
  { num: "01", title: "Enquire", desc: "Fill out our form with your event details, date, and ideas." },
  { num: "02", title: "Design", desc: "We'll collaborate to design a custom cake that fits your vision and budget." },
  { num: "03", title: "Taste Test", desc: "Sample our delicious flavors to choose the perfect combination." },
  { num: "04", title: "Delivery", desc: "We safely deliver and set up your cake anywhere in the Perth metro area." },
];

export default function HowItWorks() {
  return (
    <section className="bg-secondary text-white py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4">How It Works</h2>
          <p className="text-primary-100 max-w-2xl mx-auto opacity-90">Our simple 4-step process to getting your dream cake.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/20 -translate-y-1/2 z-0" />
          
          {steps.map((step) => (
            <div key={step.num} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-xl font-bold mb-6 shadow-lg border-4 border-secondary">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-white/80">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
