import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PabblyData.css';
import MetaTagRobot from './MetaTagRobot';

const LeadCounts = () => {
  const [leadCounts, setLeadCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  const correctPassword = "Unbundl@123";

  useEffect(() => {
    const fetchLeadCounts = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}pabbly-lead-counts`);
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data = await response.json();
        setLeadCounts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLeadCounts();
  }, [navigate]);

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === correctPassword) {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password. Please try again.');
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        <MetaTagRobot noIndex={true} noFollow={true} />
        <div className="login-container">
          <h1>Login to Access Lead Counts</h1>
          <form onSubmit={handlePasswordSubmit} className="login-form">
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </>
    );
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <>
      <MetaTagRobot noIndex={true} noFollow={true} />
      <div className="lead-counts-container">
        <h1>Pabbly Lead Counts</h1>
        <table className="lead-counts-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Lead Count</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(leadCounts).map(([date, count]) => (
              <tr key={date}>
                <td>{date}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default LeadCounts;