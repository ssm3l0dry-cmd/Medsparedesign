import { motion } from 'motion/react';

const teamMembers = [
    {
        name: 'Breanne F.',
        title: 'MEDICAL AESTHETICIAN',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop'
    },
    {
        name: 'Ana T.',
        title: 'MEDICAL AESTHETICIAN',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop'
    },
    {
        name: 'Gabriella M.',
        title: 'AESTHETIC NURSE INJECTOR',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop'
    },
    {
        name: 'Gabriella E.',
        title: 'PERMANENT MAKEUP ARTIST',
        image: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?q=80&w=600&auto=format&fit=crop'
    },
    {
        name: 'Dr. Anish Desai',
        title: 'WELLNESS & WEIGHT LOSS SPECIALIST',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop',
        video: 'https://assets.mixkit.co/videos/preview/mixkit-medical-professional-smiling-at-clinic-4389-large.mp4'
    }
];

export default function MeetTheTeam() {
    return (
        <div className="w-full bg-white flex flex-col items-center pt-24 pb-16 px-4 md:px-8">
            <div className="max-w-6xl w-full flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-spa-500 text-sm tracking-[0.2em] uppercase font-semibold">The Experts behind the Craft</span>
                    <h1 className="text-4xl md:text-5xl font-serif text-spa-900 mt-4 mb-6">Meet the Team</h1>
                    <div className="w-24 h-[1px] bg-spa-200 mx-auto" />
                </motion.div>

                <div className="flex flex-wrap justify-center gap-10 md:gap-14 w-full">
                    {teamMembers.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 * index }}
                            className="flex flex-col items-center w-full max-w-[300px]"
                        >
                            {/* Image Container similarly styled to the references */}
                            <div className="w-full aspect-square bg-gray-100 rounded-[2.5rem] overflow-hidden mb-6 shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer relative">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                {member.video && (
                                    <video
                                        src={member.video}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
                                    />
                                )}
                                <div className="absolute inset-0 bg-spa-900/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                            </div>

                            {/* Text Info */}
                            <h3 className="text-2xl font-serif text-[#C4A484] mb-2">{member.name}</h3>
                            <p className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-spa-700 mb-6 text-center">
                                {member.title}
                            </p>

                            {/* Read More button modeled after the black box in the references */}
                            <button className="bg-black hover:bg-spa-900 text-white text-xs tracking-widest uppercase px-8 py-3 transition-colors duration-300">
                                Read More
                            </button>
                        </motion.div>
                    ))}
                </div>

            </div>
        </div>
    );
}
