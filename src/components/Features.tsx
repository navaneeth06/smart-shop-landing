// /landing/components/Features.tsx
import React from 'react';
import { FaChartLine, FaUsers, FaFileExport } from 'react-icons/fa';

const features = [
  {
    icon: <FaChartLine className="w-10 h-10 text-gray-800" />,
    title: 'Real-Time Analytics',
    description: 'Track your sales, revenue, and user activity in real-time with interactive charts.',
  },
  {
    icon: <FaUsers className="w-10 h-10 text-gray-800" />,
    title: 'User Management',
    description: 'Easily manage users, roles, and permissions across your organization.',
  },
  {
    icon: <FaFileExport className="w-10 h-10 text-gray-800" />,
    title: 'Exportable Reports',
    description: 'Export CSV or PDF reports to make data-driven decisions effortlessly.',
  },
];

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50" id="features">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Features</h2>
        <p className="text-gray-600 mb-12">
          Powerful tools designed to help you manage and grow your business efficiently.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
