import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { isNonEmptyString, noDuplicate } from '../context/validation';
import { v4 as uuidv4 } from 'uuid';

const Subjects = () => {
  const { state, dispatch } = useContext(AppContext);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!isNonEmptyString(trimmed)) {
      setError('Name is required');
      return;
    }
    if (!noDuplicate(state.subjects, trimmed)) {
      setError('Subject already exists');
      return;
    }
    dispatch({ type: 'ADD_SUBJECT', payload: { id: uuidv4(), name: trimmed } });
    setName('');
    setError('');
  };

  const handleDelete = (id) => {
    // ensure subject not used in any course
    const used = state.courses.some((c) => c.subjectIds.includes(id));
    if (used) {
      setError('Cannot delete subject used in a course');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this subject?')) return;
    dispatch({ type: 'DELETE_SUBJECT', payload: id });
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="p-5 mb-4 text-white" style={{
        background: 'linear-gradient(135deg, #0d6efd 0%, #0c63e4 100%)',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3"><i className="bi bi-book-fill me-3"></i>Subject Management</h1>
          <p className="fs-5" style={{ opacity: 0.95 }}>Create, edit, and manage your subjects. Each subject can be used across multiple courses with built-in duplicate prevention.</p>
        </div>
      </div>

      <div className="container mt-4">
        <h2 className="mb-3 text-info">Subjects</h2>
        <div className="card border-info p-4 mb-4 shadow-sm">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              placeholder="Enter subject name"
            />
            <button className="btn btn-info" onClick={handleAdd} disabled={!name.trim()}>
              Add
            </button>
          </div>
          {error && <small className="text-danger d-block mt-2">{error}</small>}
        </div>

        {state.subjects.length === 0 ? (
          <div className="alert alert-info text-center py-5">
            <i className="bi bi-inbox fs-1 mb-3 d-block"></i>
            <strong>No subjects added yet.</strong><br />
            Get started by adding your first subject above.
          </div>
        ) : (
          <ul className="list-group">
            {state.subjects.map((s) => (
              <li key={s.id} className="list-group-item list-group-item-info d-flex justify-content-between align-items-center">
            {editingId === s.id ? (
              <div className="d-flex w-100">
                <input
                  className="form-control me-2"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                />
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => {
                    const trimmed = editingName.trim();
                    if (!isNonEmptyString(trimmed)) {
                      setError('Name required');
                      return;
                    }
                    if (!noDuplicate(state.subjects, trimmed)) {
                      setError('Subject already exists');
                      return;
                    }
                    dispatch({
                      type: 'UPDATE_SUBJECT',
                      payload: { id: s.id, name: trimmed }
                    });
                    setEditingId(null);
                    setEditingName('');
                    setError('');
                  }}
                >
                  Save
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setEditingId(null);
                    setEditingName('');
                    setError('');
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span>{s.name}</span>
                <div>
                  <button
                    className="btn btn-outline-secondary btn-sm me-2"
                    onClick={() => {
                      setEditingId(s.id);
                      setEditingName(s.name);
                    }}
                  >
                    Edit
                  </button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
        </ul>
      )}
      </div>
    </div>
  );
};

export default Subjects;
