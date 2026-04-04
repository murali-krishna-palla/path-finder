import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Footer } from '../components/Footer';

export const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Educational Gradient */}
      <div className="bg-gradient-to-br from-primary via-info to-secondary text-white py-20 animate-fadeIn">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-slideDown">🚀 Your Career Journey Starts Here</h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 animate-slideUp">
            AI-powered career pathway recommendations tailored to your skills and dreams
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-slideUp">
            <Link to="/signup" className="btn-primary bg-white text-primary hover:bg-gray-100 shadow-lg hover:shadow-xl">
              Get Started
            </Link>
            <Link to="/explore" className="btn-primary border-2 border-white hover:bg-white hover:text-primary">
              Explore Careers
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text animate-slideDown">Why Choose PathFinder?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card p-8 text-center hover:scale-105 transition-transform duration-300 group">
            <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">🎯</div>
            <h3 className="text-xl font-bold mb-3 text-primary">Personalized Paths</h3>
            <p className="text-gray-600">
              Get career recommendations based on your unique skills, interests, and goals
            </p>
          </div>

          <div className="card p-8 text-center hover:scale-105 transition-transform duration-300 group">
            <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">📚</div>
            <h3 className="text-xl font-bold mb-3 text-secondary">Structured Learning</h3>
            <p className="text-gray-600">
              Follow AI-generated roadmaps with clear steps, resources, and milestones
            </p>
          </div>

          <div className="card p-8 text-center hover:scale-105 transition-transform duration-300 group">
            <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">📊</div>
            <h3 className="text-xl font-bold mb-3 text-success">Progress Tracking</h3>
            <p className="text-gray-600">
              Monitor your skill development and see how close you are to your dream career
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Sign Up', description: 'Create your PathFinder account', icon: '📝' },
              { step: 2, title: 'Add Skills', description: 'Tell us about your current skills', icon: '🛠️' },
              { step: 3, title: 'Get Recommendations', description: 'Discover matching career paths', icon: '💡' },
              { step: 4, title: 'Start Learning', description: 'Follow your personalized roadmap', icon: '🎓' },
            ].map((item, index) => (
              <div key={item.step} className="text-center animate-slideUp" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 gradient-text rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 bg-white/50 hover:bg-white transition-all duration-300 shadow-md hover:shadow-lg hover:scale-110">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg text-primary mb-2">Step {item.step}: {item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary via-secondary to-tertiary text-white py-16 animate-fadeIn">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 animate-slideDown">Ready to Transform Your Career?</h2>
          <p className="text-xl mb-8 text-white/90 animate-slideUp">
            Join thousands of professionals discovering their ideal career path with PathFinder
          </p>
          <Link 
            to="/signup" 
            className="inline-flex items-center gap-2 bg-white text-primary font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition hover:shadow-xl hover:-translate-y-1 animate-pulse-soft"
          >
            Start Your Journey <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};
