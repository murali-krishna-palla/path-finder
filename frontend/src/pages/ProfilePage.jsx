import { useEffect, useState } from 'react';
import { profileService } from '../services/profileService';
import { careerService } from '../services/careerService';

export const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [skillGap, setSkillGap] = useState(null);
  const [recommendations, setRecommendations] = useState(null);

  const [formData, setFormData] = useState({
    skills: [],
    interests: [],
    careerGoal: '',
  });

  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
        setFormData({
          skills: data.skills || [],
          interests: data.interests || [],
          careerGoal: data.careerGoal || '',
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleAddSkill = () => {
    if (newSkill && !formData.skills.includes(newSkill)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill],
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skill),
    });
  };

  const handleAddInterest = () => {
    if (newInterest && !formData.interests.includes(newInterest)) {
      setFormData({
        ...formData,
        interests: [...formData.interests, newInterest],
      });
      setNewInterest('');
    }
  };

  const handleRemoveInterest = (interest) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter(i => i !== interest),
    });
  };

  const handleSaveProfile = async () => {
    try {
      await Promise.all([
        profileService.updateSkills(formData.skills),
        profileService.updateInterests(formData.interests),
        profileService.updateCareerGoal(formData.careerGoal),
      ]);
      setEditMode(false);
      alert('Profile updated successfully!');
    } catch (err) {
      alert('Error updating profile: ' + err.message);
    }
  };

  const handleGetSkillGap = async () => {
    if (!formData.careerGoal) {
      alert('Please set a career goal first');
      return;
    }

    try {
      const data = await careerService.getSkillGap(formData.careerGoal, formData.skills);
      setSkillGap(data);
    } catch (err) {
      alert('Error getting skill gap: ' + err.message);
    }
  };

  const handleGetRecommendations = async () => {
    try {
      const data = await careerService.recommendCareers(formData.skills);
      setRecommendations(data);
    } catch (err) {
      alert('Error getting recommendations: ' + err.message);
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
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">My Profile</h1>
        <button
          onClick={() => setEditMode(!editMode)}
          className="btn-primary"
        >
          {editMode ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Career Goal */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-4">Career Goal</h2>
            {editMode ? (
              <input
                type="text"
                value={formData.careerGoal}
                onChange={(e) => setFormData({ ...formData, careerGoal: e.target.value })}
                placeholder="Enter your career goal"
                className="input-field"
              />
            ) : (
              <p className="text-lg text-gray-700">{formData.careerGoal || 'Not set'}</p>
            )}
          </div>

          {/* Skills */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {formData.skills.map((skill) => (
                <div key={skill} className="flex items-center gap-2 bg-primary text-white px-3 py-1 rounded-full">
                  <span>{skill}</span>
                  {editMode && (
                    <button
                      onClick={() => handleRemoveSkill(skill)}
                      className="cursor-pointer hover:bg-secondary rounded-full w-5 h-5 flex items-center justify-center"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>

            {editMode && (
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                  placeholder="Add a skill"
                  className="input-field"
                />
                <button
                  onClick={handleAddSkill}
                  className="btn-primary"
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {/* Interests */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-4">Interests</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {formData.interests.map((interest) => (
                <div key={interest} className="flex items-center gap-2 bg-secondary text-white px-3 py-1 rounded-full">
                  <span>{interest}</span>
                  {editMode && (
                    <button
                      onClick={() => handleRemoveInterest(interest)}
                      className="cursor-pointer hover:bg-primary rounded-full w-5 h-5 flex items-center justify-center"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>

            {editMode && (
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddInterest()}
                  placeholder="Add an interest"
                  className="input-field"
                />
                <button
                  onClick={handleAddInterest}
                  className="btn-primary"
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {editMode && (
            <button
              onClick={handleSaveProfile}
              className="btn-primary w-full py-3"
            >
              Save Changes
            </button>
          )}
        </div>

        <div className="space-y-6">
          <button
            onClick={handleGetSkillGap}
            className="btn-primary w-full"
          >
            Analyze Skill Gap
          </button>

          <button
            onClick={handleGetRecommendations}
            className="btn-primary w-full"
          >
            Get Recommendations
          </button>

          {skillGap && (
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-3">Skill Gap Analysis</h3>
              <p className="text-sm text-gray-600">Goal: {skillGap.career}</p>
              <p className="text-2xl font-bold text-success mt-2">{skillGap.matchPercentage}%</p>
              <p className="text-xs text-gray-500">Match</p>
              
              {skillGap.missingSkills.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold text-sm mb-2">Missing Skills:</h4>
                  <div className="space-y-1">
                    {skillGap.missingSkills.map((skill) => (
                      <p key={skill} className="text-sm text-red-600">• {skill}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {recommendations && (
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-3">Top Recommendations</h3>
              <div className="space-y-2">
                {recommendations.recommendations?.slice(0, 3).map((rec, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded">
                    <p className="font-semibold text-sm">{rec.career}</p>
                    <p className="text-xs text-gray-600">{rec.domain}</p>
                    <p className="text-xs text-success font-bold">{rec.score}% Match</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
