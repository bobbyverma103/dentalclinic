import { Award, Users, Heart, Target } from 'lucide-react';

const team = [
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Founder & Chief Dentist',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800',
    specialty: 'Restorative Dentistry',
  },
  {
    name: 'Dr. James Chen',
    role: 'Orthodontist',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800',
    specialty: 'Orthodontic Specialist',
  },
  {
    name: 'Dr. Emma Rodriguez',
    role: 'Cosmetic Dentist',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
    specialty: 'Cosmetic & Esthetic',
  },
  {
    name: 'Dr. Michael Park',
    role: 'Surgical Dentist',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800',
    specialty: 'Oral Surgery',
  },
];

export default function About() {
  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">About SMILE CLINIC</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Dedicated to providing excellence in dental care for over 25 years
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.pexels.com/photos/3807511/pexels-photo-3807511.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Dental Office"
                className="rounded-2xl shadow-lg w-full h-96 object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                Founded in 1999, SMILE CLINIC has been at the forefront of dental innovation and patient care. Our team of experienced dentists is committed to providing exceptional care in a comfortable, welcoming environment.
              </p>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                We believe that a healthy smile is the foundation of overall wellness. That's why we invest in the latest technology and continuously update our knowledge to serve you better.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Every patient is treated like family, and we take pride in building long-lasting relationships based on trust and excellent care.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, label: 'Awards', value: '50+' },
              { icon: Users, label: 'Patients Treated', value: '10K+' },
              { icon: Heart, label: 'Success Rate', value: '99%' },
              { icon: Target, label: 'Years Experience', value: '25+' },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-8 text-center shadow-lg">
                  <Icon className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</h3>
                  <p className="text-slate-600">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 text-center mb-16">Meet Our Team</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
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
                  <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                    DDS
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-2">
                    {member.role}
                  </p>
                  <p className="text-slate-600 text-sm">
                    {member.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
          <h2 className="text-4xl font-bold mb-6">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Excellence</h3>
              <p className="text-blue-100">
                We pursue the highest standards in every aspect of patient care
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Compassion</h3>
              <p className="text-blue-100">
                We understand dental anxiety and provide a comfortable experience
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Innovation</h3>
              <p className="text-blue-100">
                We invest in latest technology and techniques for better outcomes
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
