import { Sparkles, Smile, Shield, Zap, Heart, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: Smile,
    title: 'General Dentistry',
    description: 'Comprehensive preventive care including cleanings, exams, and treatment planning.',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, bonding, and cosmetic treatments.',
    image: 'https://images.pexels.com/photos/3807512/pexels-photo-3807512.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Lightbulb,
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, more radiant smile.',
    image: 'https://images.pexels.com/photos/3807516/pexels-photo-3807516.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Shield,
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions with natural-looking results.',
    image: 'https://images.pexels.com/photos/3807513/pexels-photo-3807513.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Zap,
    title: 'Orthodontics',
    description: 'Modern braces and aligners to straighten your teeth effectively.',
    image: 'https://images.pexels.com/photos/3807514/pexels-photo-3807514.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    icon: Heart,
    title: 'Emergency Care',
    description: 'Prompt treatment for dental emergencies and urgent issues.',
    image: 'https://images.pexels.com/photos/3807515/pexels-photo-3807515.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">Our Services</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive dental solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100"
                >
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
                  </div>

                  <div className="p-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      {service.title}
                    </h3>

                    <p className="text-slate-600 mb-6">
                      {service.description}
                    </p>

                    <button className="w-full py-2 border-2 border-blue-500 text-blue-600 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-all">
                      Learn More
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">Advanced Technology</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              We use the latest dental equipment and technology to provide you with the most effective and comfortable treatments available.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <h3 className="text-2xl font-bold mb-2">Digital X-Rays</h3>
                <p className="text-blue-100">Reduced radiation, instant imaging</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">3D Scanning</h3>
                <p className="text-blue-100">Precise diagnostics and planning</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Laser Treatment</h3>
                <p className="text-blue-100">Painless, precise procedures</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
