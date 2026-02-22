import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Home = () => {
  const { state } = useContext(AppContext);

  return (
    <div>
      {/* Hero Section */}
      <div className="p-5 mb-5 text-white" style={{
        background: 'linear-gradient(135deg, #0d6efd 0%, #6610f2 50%, #4c0080 100%)',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
      }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-2 fw-bold mb-4 text-white">Education Management System</h1>
              <p className="fs-5 mb-4 text-white" style={{ opacity: 1, lineHeight: 1.8 }}>
                A comprehensive platform to manage subjects, courses, batches, and students with built-in validations, integrity checks, and complete data management capabilities.
              </p>
              <div className="d-flex gap-3">
                <a className="btn btn-light btn-lg fw-bold" href="/dashboard" role="button">
                  <i className="bi bi-bar-chart-fill me-2"></i>View Dashboard
                </a>
                <a className="btn btn-warning btn-lg fw-bold" href="/subjects" role="button">
                  <i className="bi bi-play-fill me-2"></i>Get Started
                </a>
              </div>
            </div>
            <div className="col-lg-6 text-center d-none d-lg-block">
              <div style={{ fontSize: '6rem', opacity: 0.3, color: 'white' }}>
                <i className="bi bi-graph-up me-3"></i>
                <i className="bi bi-book me-3"></i>
                <i className="bi bi-people"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mb-5">
        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <div className="text-center p-5 bg-primary bg-opacity-10 border border-primary rounded-3 shadow-sm" style={{ borderLeft: '5px solid #0d6efd' }}>
              <div className="fs-1 text-primary mb-3 fw-bold">{state.subjects.length}</div>
              <p className="fs-6 fw-bold text-dark">Subjects Created</p>
              <p className="text-muted small">Organized & Categorized</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="text-center p-5 bg-success bg-opacity-10 border border-success rounded-3 shadow-sm" style={{ borderLeft: '5px solid #198754' }}>
              <div className="fs-1 text-success mb-3 fw-bold">{state.courses.length}</div>
              <p className="fs-6 fw-bold text-dark">Courses Offered</p>
              <p className="text-muted small">Multi-Subject Programs</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="text-center p-5 bg-warning bg-opacity-10 border border-warning rounded-3 shadow-sm" style={{ borderLeft: '5px solid #ffc107' }}>
              <div className="fs-1 text-warning mb-3 fw-bold">{state.batches.length}</div>
              <p className="fs-6 fw-bold text-dark">Batches Scheduled</p>
              <p className="text-muted small">Time-Based Classes</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="text-center p-5 bg-danger bg-opacity-10 border border-danger rounded-3 shadow-sm" style={{ borderLeft: '5px solid #dc3545' }}>
              <div className="fs-1 text-danger mb-3 fw-bold">{state.students.length}</div>
              <p className="fs-6 fw-bold text-dark">Students Enrolled</p>
              <p className="text-muted small">Active Participants</p>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="container mb-5 py-5 border-top">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="display-5 fw-bold mb-4">Welcome to CourseNest</h2>
            <p className="fs-6 text-muted mb-3" style={{ lineHeight: 1.8 }}>
              <i className="bi bi-check-circle-fill text-success me-2"></i> Manage multiple subjects and courses
            </p>
            <p className="fs-6 text-muted mb-3" style={{ lineHeight: 1.8 }}>
              <i className="bi bi-check-circle-fill text-success me-2"></i> Schedule batches with time validation
            </p>
            <p className="fs-6 text-muted mb-3" style={{ lineHeight: 1.8 }}>
              <i className="bi bi-check-circle-fill text-success me-2"></i> Enroll students with conflict detection
            </p>
            <p className="fs-6 text-muted mb-4" style={{ lineHeight: 1.8 }}>
              <i className="bi bi-check-circle-fill text-success me-2"></i> Automatic data integrity checks
            </p>
            <a href="/dashboard" className="btn btn-primary btn-lg fw-bold">
              <i className="bi bi-arrow-right me-2"></i>Explore Dashboard
            </a>
          </div>
          <div className="col-lg-6">
            <div className="bg-light p-5 rounded-3 shadow-sm">
              <h4 className="text-center mb-4 fw-bold">System Overview</h4>
              <div className="row g-3 text-center">
                <div className="col-6">
                  <div className="py-3 bg-primary bg-opacity-10 rounded">
                    <i className="bi bi-book-fill fs-3 text-primary mb-2 d-block"></i>
                    <small className="fw-bold">Subjects</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="py-3 bg-success bg-opacity-10 rounded">
                    <i className="bi bi-journal-bookmark-fill fs-3 text-success mb-2 d-block"></i>
                    <small className="fw-bold">Courses</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="py-3 bg-warning bg-opacity-10 rounded">
                    <i className="bi bi-calendar-event-fill fs-3 text-warning mb-2 d-block"></i>
                    <small className="fw-bold">Batches</small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="py-3 bg-danger bg-opacity-10 rounded">
                    <i className="bi bi-people-fill fs-3 text-danger mb-2 d-block"></i>
                    <small className="fw-bold">Students</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mb-5">
        <h2 className="text-center mb-5 fw-bold display-5">Core Features</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card mb-4 shadow-lg border-0 h-100 transition-cards" style={{ borderTop: '4px solid #0d6efd' }}>
              <div className="card-body d-flex flex-column p-4">
                <div className="fs-1 text-primary mb-3">
                  <i className="bi bi-book-fill"></i>
                </div>
                <h5 className="card-title fw-bold fs-5 mb-3">Subject Management</h5>
                <p className="card-text flex-grow-1 text-muted">Create and organize subjects with automatic duplicate prevention and case-insensitive validation. Manage all your course materials efficiently.</p>
                <a href="/subjects" className="btn btn-primary btn-sm fw-bold mt-3">
                  <i className="bi bi-arrow-right me-2"></i>Manage
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-4 shadow-lg border-0 h-100 transition-cards" style={{ borderTop: '4px solid #198754' }}>
              <div className="card-body d-flex flex-column p-4">
                <div className="fs-1 text-success mb-3">
                  <i className="bi bi-journal-bookmark-fill"></i>
                </div>
                <h5 className="card-title fw-bold fs-5 mb-3">Course Creation</h5>
                <p className="card-text flex-grow-1 text-muted">Build courses with multiple subjects. Maintain relationships and prevent orphaned data automatically with built-in validations.</p>
                <a href="/courses" className="btn btn-success btn-sm fw-bold mt-3">
                  <i className="bi bi-arrow-right me-2"></i>Create
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-4 shadow-lg border-0 h-100 transition-cards" style={{ borderTop: '4px solid #dc3545' }}>
              <div className="card-body d-flex flex-column p-4">
                <div className="fs-1 text-danger mb-3">
                  <i className="bi bi-people-fill"></i>
                </div>
                <h5 className="card-title fw-bold fs-5 mb-3">Student Management</h5>
                <p className="card-text flex-grow-1 text-muted">Schedule batches with time validation and enroll students with automatic conflict detection across overlapping class times.</p>
                <a href="/students" className="btn btn-danger btn-sm fw-bold mt-3">
                  <i className="bi bi-arrow-right me-2"></i>Manage
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-light py-5 mb-0">
        <div className="container text-center">
          <h3 className="fw-bold mb-3 display-6">Ready to Get Started?</h3>
          <p className="fs-5 text-muted mb-4">Begin managing your education system today with our comprehensive platform.</p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <a href="/subjects" className="btn btn-primary btn-lg fw-bold">
              <i className="bi bi-plus-circle me-2"></i>Add First Subject
            </a>
            <a href="/dashboard" className="btn btn-outline-primary btn-lg fw-bold">
              <i className="bi bi-graph-up me-2"></i>View Dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
