import { useEffect, useState } from 'react';
import { profileService } from '../services/profileService';
import { careerService } from '../services/careerService';
import { useAuth } from '../hooks/useAuth';
import { Camera, Save, X } from 'lucide-react';
import { Avatar } from '../components/Avatar';

export const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [skillGap, setSkillGap] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [previewPic, setPreviewPic] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    skills: [],
    interests: [],
    careerGoal: '',
    profilePic: '',
  });

  const [newSkill, setNewSkill] = useState('');
  const [newInterest, setNewInterest] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
        setFormData({
          name: data.name || user?.name || '',
          email: data.email || user?.email || '',
          bio: data.bio || '',
          skills: data.skills || [],
          interests: data.interests || [],
          careerGoal: data.careerGoal || '',
          profilePic: data.profilePic || '',
        });
      } catch (err) {
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewPic(reader.result);
        // Store the file ref for upload
        setFormData(prev => ({ ...prev, profilePicFile: file }));
      };
      reader.readAsDataURL(file);
    }
  };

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
    setSaving(true);
    try {
      const updateData = {
        name: formData.name,
        email: formData.email,
        bio: formData.bio,
      };

      await profileService.updateProfile(updateData);
      
      // Upload profile picture if selected
      if (formData.profilePicFile) {
        const picData = await profileService.uploadProfilePic(formData.profilePicFile);
        formData.profilePic = picData.profilePic;
      }

      // Update profile properties
      const skillPromise = profileService.updateSkills(formData.skills);
      const interestPromise = profileService.updateInterests(formData.interests);
      const careerGoalPromise = profileService.updateCareerGoal(formData.careerGoal);

      await Promise.all([skillPromise, interestPromise, careerGoalPromise]);

      const updatedUser = {
        ...user,
        name: formData.name,
        email: formData.email,
      };
      updateUser(updatedUser);
      setEditMode(false);
      setPreviewPic(null);
      setFormData(prev => ({ ...prev, profilePicFile: null }));
      setError('');
      alert('Profile updated successfully!');
    } catch (err) {
      setError('Error updating profile: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleGetSkillGap = async () => {
    if (!formData.careerGoal) {
      setError('Please set a career goal first');
      return;
    }

    try {
      const data = await careerService.getSkillGap(formData.careerGoal, formData.skills);
      setSkillGap(data);
    } catch (err) {
      setError('Error getting skill gap: ' + err.message);
    }
  };

  const handleGetRecommendations = async () => {
    try {
      const data = await careerService.recommendCareers(formData.skills);
      setRecommendations(data);
    } catch (err) {
      setError('Error getting recommendations: ' + err.message);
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
        {/* Main Profile Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Picture and Basic Info */}
          <div className="card p-8">
            <div className="flex flex-col sm:flex-row gap-6 mb-6">
              <div className="relative">
                <Avatar 
                  src={previewPic || formData.profilePic} 
                  name={formData.name} 
                  size="xl" 
                />
                {editMode && (
                  <label className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-secondary">
                    <Camera size={20} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfilePicChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div className="flex-1">
                {editMode ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Bio</label>
                      <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleInputChange}
                        placeholder="Tell us about yourself..."
                        className="input-field resize-none h-20"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-2xl font-bold">{formData.name}</h2>
                    <p className="text-gray-600">{formData.email}</p>
                    {formData.bio && (
                      <p className="text-gray-700 mt-2">{formData.bio}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Career Goal */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-4">Career Goal</h2>
            {editMode ? (
              <input
                type="text"
                name="careerGoal"
                value={formData.careerGoal}
                onChange={handleInputChange}
                placeholder="What's your dream career?"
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
              <div className="flex gap-2">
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
              <div className="flex gap-2">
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
              disabled={saving}
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          )}
        </div>

        {/* Sidebar: Recommendations & Analytics */}
        <div className="space-y-6">
          <button
            onClick={handleGetSkillGap}
            className="btn-primary w-full py-2"
          >
            📊 Analyze Skill Gap
          </button>

          <button
            onClick={handleGetRecommendations}
            className="btn-primary w-full py-2"
          >
            🎯 Get Recommendations
          </button>

          {skillGap && (
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-3">Skill Gap Analysis</h3>
              <p className="text-sm text-gray-600 mb-2">Goal: <span className="font-semibold">{skillGap.career}</span></p>
              
              <div className="relative flex items-center justify-center mb-4">
                <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#06c755"
                    strokeWidth="8"
                    strokeDasharray={`${(skillGap.matchPercentage || 0) * 3.14} 314`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-center">
                  <p className="text-2xl font-bold text-success">{skillGap.matchPercentage}%</p>
                  <p className="text-xs text-gray-600">Match</p>
                </div>
              </div>

              {skillGap.missingSkills?.length > 0 && (
                <div>
                  <h4 className="font-semibold text-sm mb-2">Skills to Learn:</h4>
                  <div className="space-y-1">
                    {skillGap.missingSkills.map((skill) => (
                      <p key={skill} className="text-sm text-red-600 flex items-center gap-2">
                        <span>⚠️</span> {skill}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {recommendations && (
            <div className="card p-6">
              <h3 className="text-lg font-bold mb-3">Top Career Matches</h3>
              <div className="space-y-2">
                {recommendations.recommendations?.slice(0, 3).map((rec, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded hover:bg-gray-100 transition">
                    <p className="font-semibold text-sm">{rec.career}</p>
                    <p className="text-xs text-gray-600">{rec.domain}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-success font-bold">{rec.score}% Match</span>
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-success h-1.5 rounded-full" 
                          style={{ width: `${rec.score}%` }}
                        ></div>
                      </div>
                    </div>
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
