import { Scissors, Sparkles, Palette, Waves, Droplets, Star } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Precision Cuts',
    description: 'Expert haircuts tailored to your unique style and face shape. From classic to contemporary.',
    price: 'From $45',
  },
  {
    icon: Palette,
    title: 'Color Artistry',
    description: 'Full color, highlights, balayage, and color correction by certified colorists.',
    price: 'From $85',
  },
  {
    icon: Waves,
    title: 'Styling & Texture',
    description: 'Perms, straightening, keratin treatments, and special occasion styling.',
    price: 'From $65',
  },
  {
    icon: Sparkles,
    title: 'Premium Treatments',
    description: 'Deep conditioning, scalp treatments, and restorative therapy for healthy hair.',
    price: 'From $55',
  },
  {
    icon: Droplets,
    title: 'Beard & Grooming',
    description: 'Professional beard trimming, shaping, and grooming services.',
    price: 'From $30',
  },
  {
    icon: Star,
    title: 'Bridal & Events',
    description: 'Complete styling packages for your special day with trial sessions included.',
    price: 'From $150',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Premium unisex salon services delivered by award-winning stylists
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-300 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-amber-400/50">
                  <Icon className="w-8 h-8 text-slate-900" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-slate-600 mb-4 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <span className="text-2xl font-bold text-amber-600">
                    {service.price}
                  </span>
                  <button
                    onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-amber-600 font-semibold hover:text-amber-700 transition-colors"
                  >
                    Book Now →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
