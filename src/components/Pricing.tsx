
const plans = [
  { title: 'Basic', price: '$0/mo', features: ['Dashboard Access', '5 Users', 'Email Support'] },
  { title: 'Pro', price: '$1/mo', features: ['Advanced Analytics', '20 Users', 'Priority Support'] },
  { title: 'Enterprise', price: 'Contact Us', features: ['Custom Features', 'Unlimited Users', 'Dedicated Support'] },
];

export default function Pricing() {
  return (
    <section className="py-20 bg-gray-800" id="pricing">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-white mb-12">Pricing Plans</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-gray-700 p-8 rounded-xl shadow hover:shadow-lg transition relative"
            >
              {/* Plan Title */}
              <h3 className="text-2xl font-semibold text-white mb-4">{plan.title}</h3>

              {/* Price */}
              <p className="text-3xl font-bold text-white mb-6">{plan.price}</p>

              {/* Features */}
              <ul className="mb-6 text-gray-300">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-gray-400">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button className="bg-white text-gray-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
