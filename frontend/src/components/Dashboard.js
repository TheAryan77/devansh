import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { marksService } from '../services/api';
import AddMarks from './AddMarks';
import MarksList from './MarksList';

const Dashboard = () => {
  const { user } = useAuth();
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    average: 0,
    highest: 0,
  });

  const fetchMarks = async () => {
    try {
      const response = await marksService.getAll();
      setMarks(response.marks);
      calculateStats(response.marks);
    } catch (error) {
      console.error('Error fetching marks:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (marksData) => {
    if (marksData.length === 0) {
      setStats({ total: 0, average: 0, highest: 0 });
      return;
    }

    const total = marksData.length;
    const sum = marksData.reduce((acc, mark) => acc + mark.marks, 0);
    const average = (sum / total).toFixed(2);
    const highest = Math.max(...marksData.map(mark => mark.marks));

    setStats({ total, average, highest });
  };

  useEffect(() => {
    fetchMarks();
  }, []);

  const handleMarksAdded = () => {
    fetchMarks();
  };

  const handleMarksDeleted = () => {
    fetchMarks();
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome, {user?.name}!</h2>
        <p>Manage your marks and track your progress</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>{stats.total}</h3>
          <p>Total Subjects</p>
        </div>
        <div className="stat-card">
          <h3>{stats.average}</h3>
          <p>Average Marks</p>
        </div>
        <div className="stat-card">
          <h3>{stats.highest}</h3>
          <p>Highest Score</p>
        </div>
      </div>

      <AddMarks onMarksAdded={handleMarksAdded} />
      <MarksList marks={marks} onMarksDeleted={handleMarksDeleted} />
    </div>
  );
};

export default Dashboard;
