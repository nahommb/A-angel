import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahel M.',
    role: '3rd Year Software Engineering Student',
    feedback:
      'AISGP helped me pick the right elective and track my academic growth. I love how personal and smart it feels!',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    name: 'Mekdes T.',
    role: 'Computer Science Graduate',
    feedback:
      'This platform guided me through my final year — from GPA insights to choosing the right department. Highly recommended!',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg'
  },
  {
    name: 'Abel G.',
    role: 'Freshman, Information Systems',
    feedback:
      'AISGP warned me about a prerequisite I was missing. That saved my whole semester!',
    avatar: 'https://randomuser.me/api/portraits/men/52.jpg'
  }
];

const Testimonial = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          ❤️ What Students Say About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">AISGP</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <Quote className="text-indigo-500 mb-4" size={28} />
              <p className="text-gray-700 italic mb-6">"{t.feedback}"</p>
              <div className="flex items-center space-x-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500"
                />
                <div>
                  <h4 className="text-md font-semibold text-gray-800">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
