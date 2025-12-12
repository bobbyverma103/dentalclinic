import { Award, Star } from 'lucide-react';

const teamMembers = [
  {
    name: 'Alex Rivera',
    role: 'Master Stylist & Creative Director',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800',
    experience: '15 years',
    specialty: 'Precision Cuts & Color',
  },
  {
    name: 'Jordan Chen',
    role: 'Senior Colorist',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800',
    experience: '12 years',
    specialty: 'Balayage & Color Correction',
  },
  {
    name: 'Sam Taylor',
    role: 'Lead Stylist',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800',
    experience: '10 years',
    specialty: 'Modern Cuts & Styling',
  },
  {
    name: 'Morgan Blake',
    role: 'Texture Specialist',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
    experience: '8 years',
    specialty: 'Curls & Treatments',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Meet Our Experts
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Award-winning stylists dedicated to bringing your vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-amber-400 text-slate-900 px-3 py-1 rounded-full font-bold text-sm flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span>5.0</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-semibold mb-4">
                  {member.role}
                </p>

                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>{member.experience} Experience</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>{member.specialty}</span>
                  </div>
                </div>

                <button
                  onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-6 w-full py-2 border-2 border-amber-400 text-amber-600 rounded-full font-semibold hover:bg-amber-400 hover:text-slate-900 transition-all"
                >
                  Book with {member.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
