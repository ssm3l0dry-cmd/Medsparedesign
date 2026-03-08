import { motion } from 'motion/react';
import { Sparkles, ShieldCheck, Heart, Users } from 'lucide-react';

const valueProps = [
    {
        icon: <Sparkles className="w-8 h-8 text-spa-500" />,
        title: "Ageless Confidence",
        description: "Rediscover your most vibrant self with treatments designed to enhance your natural beauty and boost your everyday confidence."
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-spa-500" />,
        title: "Expert Precision",
        description: "Our world-class practitioners combine medical expertise with artistic vision to deliver results that are both safe and stunningly natural."
    },
    {
        icon: <Heart className="w-8 h-8 text-spa-500" />,
        title: "Holistic Wellness",
        description: "We don't just treat the skin; we nurture the spirit. Every visit is designed to be a restorative escape for your mind and body."
    },
    {
        icon: <Users className="w-8 h-8 text-spa-500" />,
        title: "Personalized Care",
        description: "No two faces are the same. We craft bespoke treatment plans tailored specifically to your unique anatomy and aesthetic goals."
    }
];

export default function ValueProposition() {
    return (
        <section className="py-24 bg-spa-50/50 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-spa-200/20 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-spa-700 text-sm tracking-[0.3em] uppercase font-bold mb-4 block">The Lumina Difference</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-spa-900 mb-8 leading-tight">
                            Elevating the Standard of <span className="italic text-spa-700">Aesthetic Luxury</span>
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-xl">
                            At LUMINA MD, we believe that medical aesthetics is the bridge between self-care and self-actualization. Our Beverly Hills sanctuary brings world-renowned expertise to your personal journey of transformation.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {valueProps.map((prop, index) => (
                                <motion.div
                                    key={prop.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="flex flex-col"
                                >
                                    <div className="mb-4">{prop.icon}</div>
                                    <h4 className="text-xl font-serif text-spa-900 mb-2">{prop.title}</h4>
                                    <p className="text-gray-500 text-sm leading-relaxed">{prop.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                            <img
                                src="/luxury_spa_interior.png"
                                alt="Luxury Spa Interior"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-spa-900/40 to-transparent" />
                        </div>

                        {/* Soft decorative floaters */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-10 -left-10 w-48 h-48 bg-spa-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 z-0"
                        />
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -top-10 -right-10 w-64 h-64 bg-spa-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 z-0"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
