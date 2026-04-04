import { useEffect, useState } from 'react';
import { taskService } from '../services/taskService';
import { TrendingUp, CheckCircle, Clock, Zap } from 'lucide-react';

export const ProgressPage = () => {
  const [progress, setProgress] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        setLoading(true);
        
        // Get task stats for overall progress
        const statsData = await taskService.getTaskStats();
        setStats(statsData);

        setError('');
      } catch (err) {
        setError('Failed to load progress data: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Your Progress</h1>
        <p className="text-gray-600">Track your learning journey and career development</p>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
              <p className="text-3xl font-bold text-primary mt-1">{stats?.total || 0}</p>
            </div>
            <Zap size={32} className="text-blue-400" />
          </div>
        </div>

        <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold text-success mt-1">{stats?.completed || 0}</p>
              <p className="text-xs text-gray-500 mt-1">{stats?.completionRate || 0}% complete</p>
            </div>
            <CheckCircle size={32} className="text-green-400" />
          </div>
        </div>

        <div className="card p-6 bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">In Progress</p>
              <p className="text-3xl font-bold text-warning mt-1">{stats?.inProgress || 0}</p>
            </div>
            <Clock size={32} className="text-yellow-400" />
          </div>
        </div>

        <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-secondary mt-1">{stats?.pending || 0}</p>
            </div>
            <TrendingUp size={32} className="text-purple-400" />
          </div>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="card p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">Overall Progress</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="font-semibold">Learning Progress</span>
              <span className="text-primary font-bold">{stats?.completionRate || 0}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500"
                style={{ width: `${stats?.completionRate || 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-bold mb-4">📊 Progress Breakdown</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded">
              <span className="font-medium">✅ Completed Tasks</span>
              <span className="text-lg font-bold text-success">{stats?.completed || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
              <span className="font-medium">⏳ In Progress</span>
              <span className="text-lg font-bold text-warning">{stats?.inProgress || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="font-medium">📋 Pending Tasks</span>
              <span className="text-lg font-bold text-gray-600">{stats?.pending || 0}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-bold mb-4">🎯 Learning Tips</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span className="text-primary font-bold">1.</span>
              <span>Start with foundational concepts and build gradually</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">2.</span>
              <span>Complete tasks regularly for consistent progress</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">3.</span>
              <span>Review completed tasks to reinforce learning</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">4.</span>
              <span>Stay motivated and celebrate milestones</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Motivation Message */}
      {stats?.completionRate === 100 && (
        <div className="mt-8 card p-8 bg-gradient-to-r from-green-50 to-success/10 border-2 border-success">
          <h3 className="text-2xl font-bold text-success mb-2">🎉 Congratulations!</h3>
          <p className="text-gray-700">
            You've completed all your tasks! Keep up the amazing work on your career development journey.
          </p>
        </div>
      )}
    </div>
  );
};
