"use client";

export default function ContactForm() {
  return (
    <section id="contact" className="container mx-auto px-4 py-16 scroll-mt-20">
      <div className="max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        <div className="flex-1 bg-primary p-12 text-white flex flex-col justify-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Let's Bake Something Special!</h2>
          <p className="opacity-90 mb-8">
            Fill out the form to request a quote, or email us directly at hello@sugarandbloomcakes.com.au
          </p>
          <div className="space-y-4 font-medium">
            <p>📞 1300 000 000</p>
            <p>📍 Perth, Western Australia</p>
            <p>🕒 Mon-Sat, 9am - 5pm</p>
          </div>
        </div>
        <div className="flex-1 p-12">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Name</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Event Date</label>
              <input type="date" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Cake Details / Ideas</label>
              <textarea rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Tell us about your event..." />
            </div>
            <button type="submit" className="w-full bg-secondary text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all shadow-md">
              Send Enquiry
            </button>
            <p className="text-xs text-gray-400 text-center mt-4">
              * This is a static form. It can be easily wired up to Formspree or Web3Forms.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
