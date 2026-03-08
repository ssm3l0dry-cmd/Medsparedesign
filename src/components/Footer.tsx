export default function Footer() {
  return (
    <footer className="bg-spa-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/20 pb-12">
          
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="text-2xl font-serif tracking-widest text-white mb-6 inline-block">
              LUMINA<span className="text-sm align-top ml-1">MD</span>
            </a>
            <p className="text-white/70 font-light text-sm leading-relaxed max-w-sm">
              Experience the pinnacle of aesthetic medicine in Beverly Hills. Our world-renowned experts are dedicated to revealing your natural radiance.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Blog', 'About', 'Reviews'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/70 hover:text-spa-200 transition-colors text-sm uppercase tracking-widest">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg tracking-widest mb-6">Contact</h4>
            <ul className="space-y-4 text-white/70 text-sm font-light">
              <li>123 Rodeo Drive</li>
              <li>Beverly Hills, CA 90210</li>
              <li className="pt-4">(310) 555-0198</li>
              <li>info@luminamd.com</li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/50 tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} Lumina MD. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
