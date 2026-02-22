import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { isNonEmptyString } from '../context/validation';
import { v4 as uuidv4 } from 'uuid';

const Batches = () => {
  const { state, dispatch } = useContext(AppContext);
  const [courseId, setCourseId] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!courseId) {
      setError('Select a course');
      return;
    }
    if (!isNonEmptyString(start) || !isNonEmptyString(end)) {
      setError('Start and end times are required');
      return;
    }
    if (new Date(start) >= new Date(end)) {
      setError('Start time must be before end time');
      return;
    }
    // duplicate under same course
    const dup = state.batches.some(
      (b) => b.courseId === courseId && b.start === start && b.end === end
    );
    if (dup) {
      setError('Identical batch already exists for this course');
      return;
    }
    dispatch({
      type: 'ADD_BATCH',
      payload: { id: uuidv4(), courseId, start, end }
    });
    setCourseId('');
    setStart('');
    setEnd('');
    setError('');
  };

  const handleDelete = (id) => {
    const used = state.students.some((s) => s.batchId === id);
    if (used) {
      setError('Cannot delete batch with assigned students');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this batch?')) return;
    dispatch({ type: 'DELETE_BATCH', payload: id });
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="p-5 mb-4 text-white" style={{
        background: 'linear-gradient(135deg, #ffc107 0%, #ffb300 100%)',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3" style={{color: '#000'}}><i className="bi bi-calendar-event-fill me-3"></i>Batch Management</h1>
          <p className="fs-5" style={{ opacity: 0.95, color: '#000' }}>Schedule batches for your courses with time validation. Prevent scheduling conflicts and maintain accurate batch information.</p>
        </div>
      </div>

      <div className="container mt-4">
        <h2 className="mb-3 text-warning">Batches</h2>
        <div className="card border-warning p-4 mb-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label me-2">Course:</label>
          <select
            className="form-select d-inline-block w-auto"
            value={courseId}
            onChange={(e) => { setCourseId(e.target.value); setError(''); }}
          >
            <option value="">--Select--</option>
            {state.courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Start:</label>
            <input
              type="datetime-local"
              className="form-control"
              value={start}
              onChange={(e) => { setStart(e.target.value); setError(''); }}
            />
          </div>
          <div className="col">
            <label className="form-label">End:</label>
            <input
              type="datetime-local"
              className="form-control"
              value={end}
              onChange={(e) => { setEnd(e.target.value); setError(''); }}
            />
          </div>
        </div>
        <button className="btn btn-warning" onClick={handleAdd} disabled={!courseId || !start || !end}>
          Add Batch
        </button>
        {error && <small className="text-danger d-block mt-2">{error}</small>}
      </div>

      {state.batches.length === 0 ? (
        <div className="alert alert-warning text-center py-5\">
          <i className="bi bi-inbox fs-1 mb-3 d-block\"></i>
          <strong>No batches scheduled yet.</strong><br />
          Create your first batch by selecting a course and setting time slots.
        </div>
      ) : (
        <ul className="list-group">
          {state.batches.map((b) => {
          const course = state.courses.find((c) => c.id === b.courseId);
          return (
            <li key={b.id} className="list-group-item list-group-item-warning d-flex justify-content-between align-items-start">
              <div>
                <div className="fw-bold">{course ? course.name : '—'}</div>
                <small>
                  {b.start} → {b.end}
                </small>
              </div>
              <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(b.id)}>
                Delete
              </button>
            </li>
          );
        })}
        </ul>
      )}
      </div>
    </div>
  );
};

export default Batches;
