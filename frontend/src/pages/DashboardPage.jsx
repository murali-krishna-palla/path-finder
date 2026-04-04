import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { dashboardService } from '../services/dashboardService';
import { taskService } from '../services/taskService';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [dashData, tasksData] = await Promise.all([
          dashboardService.getDashboard(),
          taskService.getTodaysTasks(),
        ]);
        setDashboard(dashData);
        setTasks(tasksData.tasks || []);
        setError('');
      } catch (err) {
        console.error('Dashboard fetch error:', err);
        // Only set error, don't redirect - PrivateRoute handles auth
        setError(err.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboard();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Your Dashboard</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="text-gray-600 text-sm font-medium">Current Career Goal</h3>
          <p className="text-2xl font-bold text-primary mt-2">{dashboard?.currentCareerGoal || 'Not Set'}</p>
        </div>
        <div className="card p-6">
          <h3 className="text-gray-600 text-sm font-medium">Skills Learned</h3>
          <p className="text-2xl font-bold text-secondary mt-2">{dashboard?.skillsCount || 0}</p>
        </div>
        <div className="card p-6">
          <h3 className="text-gray-600 text-sm font-medium">Overall Progress</h3>
          <p className="text-2xl font-bold text-success mt-2">{dashboard?.overallProgress || 0}%</p>
        </div>
      </div>

      <div className="card p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Today's Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-gray-600">No tasks for today</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span>{task.title}</span>
                <span className="text-sm text-gray-600">{task.career}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
