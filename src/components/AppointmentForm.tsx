import { motion } from 'motion/react';

export default function AppointmentForm() {
  return (
    <section id="appointment" className="py-24 bg-spa-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-spa-900 mb-4">
                Schedule Your Consultation
              </h2>
              <div className="w-16 h-1 bg-spa-500 mb-6" />
              <p className="text-spa-700/80 text-lg leading-relaxed font-light">
                Take the first step towards your aesthetic goals. Fill out the form below, and our team will contact you shortly to confirm your appointment.
              </p>
            </div>
            
            <div className="space-y-4 text-spa-900">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-spa-200 flex items-center justify-center">
                  <svg className="w-5 h-5 text-spa-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <span className="font-medium tracking-wider">(310) 555-0198</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-spa-200 flex items-center justify-center">
                  <svg className="w-5 h-5 text-spa-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <span className="font-medium tracking-wider">info@luminamd.com</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 md:p-12 rounded-2xl shadow-xl shadow-spa-900/5 relative overflow-hidden"
          >
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-spa-200 rounded-bl-full opacity-50 -z-0" />
            
            <form className="relative z-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-xs font-semibold tracking-widest uppercase text-spa-700">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors"
                    placeholder="Jane"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors"
                  placeholder="(555) 000-0000"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors"
                  placeholder="jane@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="comments" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Comments / Questions (Optional)</label>
                <textarea
                  id="comments"
                  rows={4}
                  className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-spa-900 text-white py-4 text-sm tracking-widest uppercase hover:bg-spa-700 transition-colors duration-300"
              >
                Request Appointment
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
