export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">PathFinder</h3>
            <p className="text-gray-400">Your AI-powered career pathway recommendation system</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <p className="text-gray-400">Email: info@pathfinder.com</p>
            <p className="text-gray-400">Support available 24/7</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 PathFinder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
