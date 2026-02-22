import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Dashboard = () => {
  const { state } = useContext(AppContext);
  return (
    <div>
      {/* Hero Section */}
      <div className="p-5 mb-4 text-white" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '280px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3"><i className="bi bi-bar-chart-fill me-3"></i>Analytics Dashboard</h1>
          <p className="fs-5" style={{ opacity: 0.95 }}>Monitor your system performance with real-time statistics of all subjects, courses, batches, and students.</p>
        </div>
      </div>

      <div className="container mt-4">
        <h2 className="mb-3 text-primary">Dashboard</h2>
        <div className="row g-3">
        <div className="col-6 col-md-3">
          <div className="card text-center border-primary bg-primary bg-opacity-10">
            <div className="card-body text-primary">
              <h5 className="card-title">Total Subjects</h5>
              <p className="card-text display-6">{state.subjects.length}</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card text-center border-success bg-success bg-opacity-10">
            <div className="card-body text-success">
              <h5 className="card-title">Total Courses</h5>
              <p className="card-text display-6">{state.courses.length}</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card text-center border-warning bg-warning bg-opacity-10">
            <div className="card-body text-warning">
              <h5 className="card-title">Total Batches</h5>
              <p className="card-text display-6">{state.batches.length}</p>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card text-center border-danger bg-danger bg-opacity-10">
            <div className="card-body text-danger">
              <h5 className="card-title">Total Students</h5>
              <p className="card-text display-6">{state.students.length}</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
