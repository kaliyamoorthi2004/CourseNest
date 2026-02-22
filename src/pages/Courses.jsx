import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { isNonEmptyString, noDuplicate } from '../context/validation';
import { v4 as uuidv4 } from 'uuid';

const Courses = () => {
  const { state, dispatch } = useContext(AppContext);
  const [name, setName] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [error, setError] = useState('');

  const toggleSubject = (id) => {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!isNonEmptyString(trimmed)) {
      setError('Course name is required');
      return;
    }
    if (selectedSubjects.length < 2) {
      setError('Select at least two subjects');
      return;
    }
    if (!noDuplicate(state.courses, trimmed)) {
      setError('Course already exists');
      return;
    }
    dispatch({
      type: 'ADD_COURSE',
      payload: { id: uuidv4(), name: trimmed, subjectIds: selectedSubjects }
    });
    setName('');
    setSelectedSubjects([]);
    setError('');
  };

  const handleDelete = (id) => {
    const used = state.batches.some((b) => b.courseId === id);
    if (used) {
      setError('Cannot delete course with existing batches');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    dispatch({ type: 'DELETE_COURSE', payload: id });
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="p-5 mb-4 text-white" style={{
        background: 'linear-gradient(135deg, #198754 0%, #157347 100%)',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3"><i className="bi bi-journal-bookmark-fill me-3"></i>Course Management</h1>
          <p className="fs-5" style={{ opacity: 0.95 }}>Create and organize courses by combining multiple subjects. Build flexible learning paths with automatic relationship validation.</p>
        </div>
      </div>

      <div className="container mt-4">
        <h2 className="mb-3 text-success">Courses</h2>
        <div className="card border-success p-4 mb-4 shadow-sm">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            placeholder="Enter course name"
          />
        </div>
        <div className="mb-3">
          <p>Select Subjects:</p>
          <div className="row">
            {state.subjects.map((s) => (
              <div key={s.id} className="col-6 col-md-4">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={selectedSubjects.includes(s.id)}
                    onChange={() => toggleSubject(s.id)}
                    id={`sub-${s.id}`}
                  />
                  <label className="form-check-label" htmlFor={`sub-${s.id}`}>{s.name}</label>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="btn btn-success" onClick={handleAdd} disabled={!name.trim() || selectedSubjects.length < 2}>
          Add Course
        </button>
        {error && <small className="text-danger d-block mt-2">{error}</small>}
        </div>

      {state.courses.length === 0 ? (
        <div className="alert alert-success text-center py-5">
          <i className="bi bi-inbox fs-1 mb-3 d-block"></i>
          <strong>No courses created yet.</strong><br />
          Start by creating a new course with your subjects.
        </div>
      ) : (
        <ul className="list-group">
          {state.courses.map((c) => (
            <li key={c.id} className="list-group-item list-group-item-success d-flex justify-content-between align-items-start">
              <div>
                <div className="fw-bold">{c.name}</div>
                <small>
                  {c.subjectIds.map((id) => {
                    const subj = state.subjects.find((s) => s.id === id);
                    return subj ? subj.name : '';
                  }).join(', ')}
                </small>
              </div>
              <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(c.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      </div>
    </div>
  );
};

export default Courses;
