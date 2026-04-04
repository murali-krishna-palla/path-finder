import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary via-secondary to-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">🚀 Your Career Journey Starts Here</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            AI-powered career pathway recommendations tailored to your skills and dreams
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/signup" className="btn-primary bg-white text-primary hover:bg-gray-100">
              Get Started
            </Link>
            <Link to="/explore" className="btn-primary border-2 border-white hover:bg-white hover:text-primary">
              Explore Careers
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 backgroundColor: max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose PathFinder?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3">Personalized Paths</h3>
            <p className="text-gray-600">
              Get career recommendations based on your unique skills, interests, and goals
            </p>
          </div>

          <div className="card p-8 text-center">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-3">Structured Learning</h3>
            <p className="text-gray-600">
              Follow AI-generated roadmaps with clear steps, resources, and milestones
            </p>
          </div>

          <div className="card p-8 text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3">Progress Tracking</h3>
            <p className="text-gray-600">
              Monitor your skill development and see how close you are to your dream career
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Sign Up', description: 'Create your PathFinder account' },
              { step: 2, title: 'Add Skills', description: 'Tell us about your current skills' },
              { step: 3, title: 'Get Recommendations', description: 'Discover matching career paths' },
              { step: 4, title: 'Start Learning', description: 'Follow your personalized roadmap' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Career?</h2>
          <p className="text-xl mb-8 text-gray-100">
            Join thousands of professionals discovering their ideal career path with PathFinder
          </p>
          <Link 
            to="/signup" 
            className="inline-flex items-center gap-2 bg-white text-primary font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition"
          >
            Start Your Journey <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};
