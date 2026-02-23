// /landing/components/Testimonials.tsx
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  { name: 'Alice Johnson', company: 'Acme Inc', feedback: 'This dashboard transformed the way our team works!' },
  { name: 'Bob Smith', company: 'TechCorp', feedback: 'Beautiful design and super easy to use.' },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">What Our Users Say</h2>
        <div className="grid md:grid-cols-2 gap-10">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition transform hover:scale-105"
            >
              <div className="flex justify-center mb-4">
                <FaQuoteLeft className="text-gray-400 w-6 h-6" />
              </div>
              <p className="text-gray-700 italic mb-6">"{t.feedback}"</p>
              <p className="font-semibold text-gray-900">{t.name}</p>
              <p className="text-gray-500">{t.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
