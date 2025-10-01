import { type FormEvent, useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! We will contact you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[--color-brand] to-orange-600 text-white">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Franchise?
          </h2>
          <p className="text-lg opacity-90">
            Fill out the form below and we'll get in touch with you
          </p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-[--radius-card] p-8 text-slate-900">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="name" className="block font-medium mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-[--color-brand] focus:ring-2 focus:ring-red-100"
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-medium mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-[--color-brand] focus:ring-2 focus:ring-red-100"
              />
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="phone" className="block font-medium mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-[--color-brand]"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-[--color-brand] focus:ring-2 focus:ring-red-100"
            />
          </div>
          <button 
            type="submit" 
            className="w-full inline-flex items-center justify-center px-10 py-5 rounded-xl font-bold text-xl bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 transition-all shadow-2xl hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border-4 border-red-600"
          >
            Submit Application
          </button>
        </form>
      </div>
    </section>
  );
}

