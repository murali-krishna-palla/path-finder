import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { careerService } from '../services/careerService';
import { CheckCircle } from 'lucide-react';

export const RoadmapPage = () => {
  const [searchParams] = useSearchParams();
  const career = searchParams.get('career');
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userLevel, setUserLevel] = useState('beginner');

  useEffect(() => {
    const fetchRoadmap = async () => {
      if (!career) {
        setError('Career not specified');
        setLoading(false);
        return;
      }

      try {
        const data = await careerService.generateRoadmap(career, userLevel);
        setRoadmap(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchRoadmap();
  }, [career, userLevel]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2">{career} Learning Roadmap</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {roadmap && (
        <div className="space-y-6">
          <div className="card p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-sm font-medium text-gray-600">Current Level</h3>
                <select
                  value={userLevel}
                  onChange={(e) => setUserLevel(e.target.value)}
                  className="input-field mt-2"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm font-medium text-gray-600">Domain</p>
                  <p className="font-bold">{roadmap.domain}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Difficulty</p>
                  <p className="font-bold">{roadmap.difficulty}</p>
                </div>
              </div>
            </div>
            <p className="text-gray-700">{roadmap.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-4">Salary Range</h3>
              <p className="text-2xl font-bold text-secondary">${roadmap.salary?.min}k - ${roadmap.salary?.max}k</p>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-4">Required Skills ({roadmap.requiredSkills?.length})</h3>
              <div className="flex flex-wrap gap-2">
                {roadmap.requiredSkills?.slice(0, 6).map((skill) => (
                  <span key={skill} className="bg-primary text-white text-sm px-3 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-8">Your Learning Path</h2>

          <div className="relative">
            {roadmap.roadmap?.map((phase, index) => (
              <div key={index} className="relative mb-10 last:mb-0">
                <div className={`card p-6 ${index % 2 === 0 ? 'ml-0 mr-auto md:mr-auto lg:mr-3/4' : 'ml-auto md:ml-auto mr-0 lg:ml-3/4'} w-full md:w-1/2`}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white font-bold text-sm">
                        {phase.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-primary">{phase.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{phase.description}</p>
                      
                      {phase.topics && (
                        <div className="mt-3">
                          <span className="font-semibold text-sm">Topics:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {phase.topics.map((topic, i) => (
                              <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {phase.resources && phase.resources.length > 0 && (
                        <div className="mt-3">
                          <span className="font-semibold text-sm">Resources:</span>
                          <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                            {phase.resources.map((resource, i) => (
                              <li key={i}>{resource}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {phase.estimatedCompletion && (
                        <p className="text-xs text-gray-500 mt-3">
                          Estimated completion: {new Date(phase.estimatedCompletion).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
