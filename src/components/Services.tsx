import { motion } from 'motion/react';

const services = [
  {
    title: 'Facial Rejuvenation',
    description: 'Advanced treatments to restore youthful radiance and smooth fine lines.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Body Contouring',
    description: 'Non-invasive sculpting to refine and enhance your natural silhouette.',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Laser Therapy',
    description: 'Precision laser treatments for skin resurfacing and hair removal.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-spa-500 text-sm tracking-[0.2em] uppercase font-semibold">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif text-spa-900 mt-4 mb-6">Signature Services</h2>
          <div className="w-24 h-[1px] bg-spa-200 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden relative mb-6 rounded-lg aspect-[3/4]">
                <div className="absolute inset-0 bg-spa-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif text-spa-900 mb-3 group-hover:text-spa-500 transition-colors">{service.title}</h3>
              <p className="text-gray-500 font-light text-sm leading-relaxed">
                {service.description}
              </p>
              <div className="mt-4 flex items-center text-spa-700 text-xs tracking-widest uppercase font-semibold group-hover:text-spa-500 transition-colors">
                <span>Learn More</span>
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
