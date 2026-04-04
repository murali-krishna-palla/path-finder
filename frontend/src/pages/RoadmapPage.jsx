import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { careerService } from '../services/careerService';
import { Zap, BookOpen } from 'lucide-react';

export const RoadmapPage = () => {
  const [searchParams] = useSearchParams();
  const career = searchParams.get('career');
  const [careerDetails, setCareerDetails] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingRoadmap, setGeneratingRoadmap] = useState(false);
  const [error, setError] = useState('');
  const [userLevel, setUserLevel] = useState('beginner');

  // Fetch career details
  useEffect(() => {
    const fetchCareerDetails = async () => {
      if (!career) {
        setError('Career not specified');
        setLoading(false);
        return;
      }

      try {
        const allCareers = await careerService.getAllCareers();
        const foundCareer = allCareers.find(c => c.title === decodeURIComponent(career));
        
        if (!foundCareer) {
          setError('Career not found');
        } else {
          setCareerDetails(foundCareer);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCareerDetails();
  }, [career]);

  const handleGenerateRoadmap = async () => {
    if (!career) {
      setError('Career not specified');
      return;
    }

    setGeneratingRoadmap(true);
    setError('');

    try {
      const data = await careerService.generateRoadmap(career, userLevel);
      setRoadmap(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate roadmap');
    } finally {
      setGeneratingRoadmap(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2">{career}</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {careerDetails && (
        <div className="space-y-6">
          {/* Job Overview Section */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold mb-4">Job Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Domain</p>
                <p className="text-lg font-semibold text-primary">{careerDetails.domain}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Difficulty Level</p>
                <p className="text-lg font-semibold text-secondary">{careerDetails.difficulty}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Average Salary (India)</p>
                <p className="text-lg font-semibold text-success">{careerDetails.averageSalaryIndia_LPA} LPA</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Market Demand</p>
                <div className="flex items-center gap-4">
                  <svg width="80" height="80" viewBox="0 0 80 80" className="transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="6"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      fill="none"
                      stroke="#667eea"
                      strokeWidth="6"
                      strokeDasharray={`${(careerDetails.marketDemandScore || 0) * 2.2} 220`}
                      strokeLinecap="round"
                      style={{ transition: 'stroke-dasharray 0.5s ease' }}
                    />
                  </svg>
                  <div>
                    <p className="text-2xl font-bold text-primary">{careerDetails.marketDemandScore || 0}/10</p>
                    <p className="text-xs text-gray-600">Market Demand Score</p>
                  </div>
                </div>
              </div>
            </div>

            <hr className="my-6" />

            {/* Job Description */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <BookOpen size={20} className="text-primary" />
                Job Description
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {careerDetails.summary || 'A professional who works in the ' + careerDetails.title + ' field, responsible for developing and implementing solutions using the required skills and knowledge.'}
              </p>
            </div>

            {/* Key Responsibilities */}
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Zap size={20} className="text-secondary" />
                Key Responsibilities
              </h3>
              <ul className="space-y-2">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-gray-700">Design and develop solutions using {careerDetails.requiredSkills?.slice(0, 2).join(' and ')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-gray-700">Collaborate with team members to deliver high-quality projects</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-gray-700">Maintain and optimize existing systems and applications</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-gray-700">Stay updated with industry trends and best practices</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-gray-700">Mentor junior team members and contribute to technical documentation</span>
                </li>
              </ul>
            </div>

            {/* Required Skills */}
            <div>
              <h3 className="text-xl font-bold mb-3">Required Skills ({careerDetails.requiredSkills?.length || 0})</h3>
              <div className="flex flex-wrap gap-2">
                {careerDetails.requiredSkills?.map((skill) => (
                  <span key={skill} className="bg-primary text-white text-sm px-4 py-2 rounded-full hover:bg-secondary transition">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Roadmap Section */}
          <div className="card p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Learning Roadmap</h2>
              <div className="flex gap-3">
                <select
                  value={userLevel}
                  onChange={(e) => setUserLevel(e.target.value)}
                  className="input-field"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
                <button
                  onClick={handleGenerateRoadmap}
                  disabled={generatingRoadmap}
                  className="btn-primary disabled:opacity-50 flex items-center gap-2"
                >
                  {generatingRoadmap ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap size={18} />
                      Generate Roadmap
                    </>
                  )}
                </button>
              </div>
            </div>

            {roadmap ? (
              <div className="space-y-6">
                <div className="bg-blue-50 border-l-4 border-primary p-4 rounded">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Estimated Learning Time:</span> {roadmap.roadmap?.length || 0} phases
                    ({roadmap.roadmap?.length * 2} weeks approx)
                  </p>
                </div>

                <div className="relative">
                  {roadmap.roadmap?.map((phase, index) => (
                    <div key={index} className="relative mb-8 last:mb-0 flex gap-4">
                      {/* Timeline */}
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                          {phase.step}
                        </div>
                        {index < roadmap.roadmap.length - 1 && (
                          <div className="w-1 h-16 bg-gray-300"></div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-2">
                        <div className="card p-4 hover:shadow-lg transition">
                          <h4 className="text-lg font-bold text-primary mb-2">{phase.title}</h4>
                          <p className="text-gray-600 text-sm mb-3">{phase.description}</p>

                          {phase.topics && phase.topics.length > 0 && (
                            <div className="mb-3">
                              <p className="text-xs font-semibold text-gray-700 mb-2">Topics to Learn:</p>
                              <div className="flex flex-wrap gap-1">
                                {phase.topics.map((topic, i) => (
                                  <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                                    {topic}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {phase.resources && phase.resources.length > 0 && (
                            <div className="mb-3">
                              <p className="text-xs font-semibold text-gray-700 mb-2">Learning Resources:</p>
                              <ul className="space-y-1">
                                {phase.resources.slice(0, 3).map((resource, i) => (
                                  <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                                    <span className="text-primary mt-1">▸</span>
                                    <span>{resource}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {phase.estimatedCompletion && (
                            <p className="text-xs text-gray-500 border-t pt-2">
                              📅 Target: {new Date(phase.estimatedCompletion).toLocaleDateString('en-US', { 
                                month: 'short', 
                                year: 'numeric' 
                              })}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">No roadmap generated yet. Click the button above to generate a personalized learning roadmap using AI.</p>
                <button
                  onClick={handleGenerateRoadmap}
                  disabled={generatingRoadmap}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  {generatingRoadmap ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap size={18} />
                      Generate Your First Roadmap
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
