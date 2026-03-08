import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const allServices = [
  { id: 'laser-hair', name: 'Laser Hair Removal', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=207&auto=format&fit=crop', description: 'Permanent hair reduction using advanced laser technology for smooth skin.', price: 'Starting at $150' },
  { id: 'botox', name: 'Botox & Xeomin', image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=207&auto=format&fit=crop', description: 'Neuromodulators to relax facial muscles and smooth out fine lines. Look naturally refreshed.', price: '$12/unit' },
  { id: 'coolsculpting', name: 'CoolSculpting', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=207&auto=format&fit=crop', description: 'Non-invasive fat reduction treatment to contour your body without surgery or downtime.', price: 'Starting at $600/cycle' },
  { id: 'clear-brilliant', name: 'Clear + Brilliant', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=207&auto=format&fit=crop', description: 'Gentle laser treatment to prevent early signs of aging and maintain radiant, glowing skin.', price: '$350/session' },
  { id: 'potenza', name: 'Potenza RF Microneedling', image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=207&auto=format&fit=crop', description: 'Advanced radiofrequency microneedling for deep skin tightening and texture improvement.', price: '$750/session' },
  { id: 'skinpen', name: 'SkinPen Microneedling', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=207&auto=format&fit=crop', description: 'Clinically proven collagen induction therapy for reducing scarring and fine lines.', price: '$350/session' },
  { id: 'rejuran', name: 'Rejuran Salmon DNA', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=207&auto=format&fit=crop', description: 'Innovative skin healing treatment using polynucleotides for deep cellular regeneration.', price: '$800/session' },
  { id: 'thermage', name: 'Thermage', image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=207&auto=format&fit=crop', description: 'Non-invasive radiofrequency therapy to visibly smooth, tighten and contour your skin.', price: 'Starting at $2500' },
  { id: 'tattoo', name: 'Tattoo Removal', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=207&auto=format&fit=crop', description: 'Safe and effective advanced laser technology to remove unwanted tattoos of all colors.', price: 'Starting at $200' },
  { id: 'hydrafacial', name: 'Hydrafacial', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=207&auto=format&fit=crop', description: 'A medical-grade refreshing treatment that cleanses, extracts, and intensely hydrates.', price: '$199' },
  { id: 'ipl', name: 'IPL Photofacial', image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=207&auto=format&fit=crop', description: 'Intense Pulsed Light therapy effectively treating sun damage, rosacea, and dark spots.', price: '$300/session' },
  { id: 'fillers', name: 'Dermal Fillers', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=207&auto=format&fit=crop', description: 'Premium injectables designed to restore lost volume and beautifully enhance facial contours.', price: 'Starting at $650' },
  { id: 'instant-glow', name: 'Instant Glow Laser Facial', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=207&auto=format&fit=crop', description: 'A quick, zero-downtime laser treatment targeting superficial layers for an immediate glow.', price: '$250' },
];

export default function ServicesPage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [step, setStep] = useState<'services' | 'form'>('services');
  const [comments, setComments] = useState('');

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    setComments(`I am interested in ${serviceName}.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full bg-gradient-to-br from-spa-50 via-white to-spa-200 flex items-center justify-center pt-20 pb-12 px-4 md:px-8 mt-14 overflow-hidden"
      style={{ height: 'calc(100vh - 3.5rem)' }}
    >
      <div className="max-w-6xl w-full h-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white relative overflow-hidden flex flex-col">

        <div
          className="flex-1 flex w-[200%] transition-transform duration-700 ease-in-out h-[calc(100%-5rem)]"
          style={{ transform: step === 'form' ? 'translateX(-50%)' : 'translateX(0)' }}
        >

          {/* Step 1: Services Side (Left Half) */}
          <div className="w-1/2 h-full flex flex-col relative px-6 md:px-10 pt-6 md:pt-10 pb-0">
            <div className="mb-6 flex-shrink-0">
              <h1 className="text-2xl md:text-3xl font-sans text-spa-900 mb-2 font-medium">What service are you interested in?</h1>
              <p className="text-spa-500 text-sm tracking-wide">Select a treatment to view details and pricing.</p>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-24">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 auto-rows-max items-start">
                {allServices.map((service, index) => {
                  const isHovered = hoveredId === service.id;
                  const isSelected = selectedService === service.name;
                  const bgColors = ['bg-white', 'bg-spa-50/30', 'bg-gray-50/50'];
                  const bgColor = bgColors[index % bgColors.length];

                  return (
                    <motion.div
                      layout="position"
                      key={service.id}
                      onMouseEnter={() => setHoveredId(service.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => handleSelectService(service.name)}
                      className={`relative flex flex-col cursor-pointer overflow-hidden border rounded-xl transition-all duration-300 transform-gpu
                         ${isSelected ? 'border-spa-900 ring-1 ring-spa-900 shadow-md bg-white' :
                          isHovered ? 'shadow-lg border-spa-500 bg-white z-10 scale-[1.02]' :
                            `border-gray-100/80 ${bgColor} z-0 hover:border-spa-300 hover:shadow-sm`}`}
                    >
                      <div className="flex items-center p-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-spa-200/30 mr-3 border border-spa-200/50">
                          <img src={service.image} alt={service.name} className="w-full h-full object-cover pointer-events-none" />
                        </div>
                        <h3 className={`font-sans font-medium text-sm md:text-base transition-colors duration-300 ${isHovered || isSelected ? 'text-spa-700' : 'text-spa-900'}`}>
                          {service.name}
                        </h3>
                      </div>

                      <AnimatePresence initial={false}>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="px-4 overflow-hidden text-xs text-gray-600"
                          >
                            <motion.p className="pb-3 leading-relaxed">
                              {service.description}
                            </motion.p>
                            <motion.div className="font-semibold text-spa-900 border-t border-gray-100 pt-3 pb-4 flex items-center justify-between">
                              <span className="text-gray-400 font-medium text-[10px] uppercase tracking-widest">Pricing</span>
                              <span className="text-spa-700 text-sm">{service.price}</span>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Fixed Footer overlay for Services Side to hide scroll overflow elegantly */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />

          </div>

          {/* Step 2: Form Side (Right Half) */}
          <div className="w-1/2 h-full flex flex-col relative px-6 md:px-10 pt-6 md:pt-10 pb-0">
            <div className="mb-6 flex-shrink-0">
              <h1 className="text-2xl md:text-3xl font-sans text-spa-900 mb-2 font-medium">Book {selectedService}</h1>
              <div className="w-12 h-1 bg-spa-500" />
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 pb-24">
              <form className="space-y-6 max-w-3xl" id="bookingForm" onSubmit={(e) => { e.preventDefault(); alert('Booking requested!'); setStep('services'); setSelectedService(null); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-xs font-semibold tracking-widest uppercase text-spa-700">First Name</label>
                    <input type="text" id="firstName" className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors" placeholder="Jane" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Last Name</label>
                    <input type="text" id="lastName" className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors" placeholder="Doe" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Phone Number</label>
                  <input type="tel" id="phone" className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors" placeholder="(555) 000-0000" required />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Email Address</label>
                  <input type="email" id="email" className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors" placeholder="jane@example.com" required />
                </div>

                <div className="space-y-2">
                  <label htmlFor="comments" className="text-xs font-semibold tracking-widest uppercase text-spa-700">Comments / Questions</label>
                  <textarea
                    id="comments"
                    rows={3}
                    className="w-full border-b border-gray-300 py-3 bg-transparent focus:outline-none focus:border-spa-500 transition-colors resize-none"
                    placeholder="How can we help you?"
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                  ></textarea>
                </div>
              </form>
            </div>
            {/* Footer fade overlay for Form Side */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />

          </div>

        </div>

        {/* Absolute Footer Navigation - shared between both steps, content changes dynamically */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-white/95 border-t border-gray-100 flex items-center px-6 md:px-10 z-20 shadow-[0_-15px_30px_-15px_rgba(0,0,0,0.1)]">

          <AnimatePresence mode="wait" initial={false}>
            {step === 'services' ? (
              <motion.div
                key="footer-services"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between w-full"
              >
                <span className="text-spa-500 font-medium text-sm">Select your service</span>
                <button
                  onClick={() => {
                    if (selectedService) setStep('form');
                  }}
                  disabled={!selectedService}
                  className={`px-8 py-3 rounded-xl uppercase text-xs tracking-widest font-semibold transition-colors duration-300 shadow-sm
                             ${selectedService ? 'bg-spa-900 text-white hover:bg-spa-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                >
                  Continue
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="footer-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-between w-full"
              >
                <span className="text-spa-500 font-medium text-sm">Book your appointment</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => setStep('services')} type="button" className="px-6 py-3 border border-gray-300 text-gray-600 rounded-xl hover:bg-gray-50 uppercase text-xs tracking-widest font-semibold transition-colors">
                    Back
                  </button>
                  <button type="submit" form="bookingForm" className="px-8 py-3 bg-spa-900 text-white rounded-xl hover:bg-spa-700 uppercase text-xs tracking-widest font-semibold transition-colors shadow-md">
                    Book
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}
