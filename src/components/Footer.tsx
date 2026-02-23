import footerBg from '../assets/footer-bg.jpg'; // import your footer background image

export default function Footer() {
  return (
    <footer
      className="relative bg-indigo-600 text-white py-10"
      style={{
        backgroundImage: `url(${footerBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Footer content */}
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-200">&copy; 2025 SaaS Analytics Dashboard. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:underline text-gray-200">Privacy</a>
          <a href="#" className="hover:underline text-gray-200">Terms</a>
          <a href="#" className="hover:underline text-gray-200">Contact</a>
        </div>
      </div>
    </footer>
  );
}
