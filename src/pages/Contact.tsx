import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 to-yellow-50 py-20">
        <div className="container max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-slate-700">
            Get in touch with our franchise team
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-8 bg-slate-50 rounded-[--radius-card]">
              <div className="w-16 h-16 bg-[--color-brand] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Phone</h3>
              <p className="text-slate-600">0917 750 1155</p>
            </div>

            <div className="text-center p-8 bg-slate-50 rounded-[--radius-card]">
              <div className="w-16 h-16 bg-[--color-brand] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Email</h3>
              <p className="text-slate-600">laviesia@timyaslechonmanok.com</p>
            </div>

            <div className="text-center p-8 bg-slate-50 rounded-[--radius-card]">
              <div className="w-16 h-16 bg-[--color-brand] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Head Office</h3>
              <p className="text-slate-600">044 Linga, Pila</p>
              <p className="text-slate-600">Laguna, Philippines</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Office Hours */}
      <section className="py-20 bg-slate-50">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Office Hours
          </h2>
          <div className="bg-white p-8 rounded-[--radius-card] shadow-lg max-w-md mx-auto">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium text-slate-900">Monday - Friday</span>
                <span className="text-slate-600">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-slate-900">Saturday</span>
                <span className="text-slate-600">9:00 AM - 3:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-slate-900">Sunday</span>
                <span className="text-slate-600">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

