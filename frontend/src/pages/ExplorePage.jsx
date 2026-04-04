import { useEffect, useState } from 'react';
import { careerService } from '../services/careerService';
import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';

export const ExplorePage = () => {
  const [careers, setCareers] = useState([]);
  const [filteredCareers, setFilteredCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('');
  const [domains, setDomains] = useState([]);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const data = await careerService.getAllCareers();
        setCareers(data);
        setFilteredCareers(data);
        
        const uniqueDomains = [...new Set(data.map(c => c.domain))];
        setDomains(uniqueDomains);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCareers();
  }, []);

  useEffect(() => {
    let filtered = careers;

    if (searchTerm) {
      filtered = filtered.filter(c =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDomain) {
      filtered = filtered.filter(c => c.domain === selectedDomain);
    }

    setFilteredCareers(filtered);
  }, [searchTerm, selectedDomain, careers]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Explore Careers</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="card p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Search</label>
            <input
              type="text"
              placeholder="Search careers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Domain</label>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="input-field"
            >
              <option value="">All Domains</option>
              {domains.map(domain => (
                <option key={domain} value={domain}>{domain}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => (
          <Link
            key={career._id}
            to={`/roadmap?career=${encodeURIComponent(career.title)}`}
            className="card p-6 hover:shadow-xl transition cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-primary">{career.title}</h3>
              <TrendingUp size={20} className="text-secondary" />
            </div>
            <p className="text-gray-600 text-sm mb-3">{career.description}</p>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Domain:</span> {career.domain}</p>
              <p><span className="font-semibold">Difficulty:</span> {career.difficulty}</p>
              <p><span className="font-semibold">Salary Range:</span> ${career.salary?.min}k - ${career.salary?.max}k</p>
              <div className="pt-2">
                <span className="font-semibold text-sm">Required Skills:</span>
                <div className="flex flex-wrap gap-1 mt-2">
                  {career.requiredSkills?.slice(0, 3).map((skill) => (
                    <span key={skill} className="bg-primary text-white text-xs px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                  {career.requiredSkills?.length > 3 && (
                    <span className="bg-gray-300 text-gray-700 text-xs px-2 py-1 rounded">
                      +{career.requiredSkills.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredCareers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No careers found matching your criteria</p>
        </div>
      )}
    </div>
  );
};
