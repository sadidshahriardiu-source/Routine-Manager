import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

export default function RoutineForm({ routine, selectedDay, days, onSave, onClose }) {
  const [formData, setFormData] = useState({
    id: '',
    day: selectedDay,
    courseCode: '',
    courseTitle: '',
    time: '',
    room: '',
    teacher: ''
  });

  useEffect(() => {
    if (routine) {
      setFormData(routine);
    }
  }, [routine]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{routine ? 'Edit Class' : 'Add New Class'}</h2>
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="day">Day</label>
            <select 
              id="day" 
              name="day" 
              className="form-control" 
              value={formData.day} 
              onChange={handleChange}
              required
            >
              {days.map(d => (
                <option key={d} value={d} style={{ color: 'black' }}>{d}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="courseCode">Course Code</label>
              <input 
                type="text" 
                id="courseCode" 
                name="courseCode" 
                className="form-control" 
                placeholder="e.g. CSE112"
                value={formData.courseCode}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input 
                type="time" 
                id="time" 
                name="time" 
                className="form-control" 
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="courseTitle">Course Title</label>
            <input 
              type="text" 
              id="courseTitle" 
              name="courseTitle" 
              className="form-control" 
              placeholder="e.g. Computer Fundamentals"
              value={formData.courseTitle}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="room">Room Number</label>
              <input 
                type="text" 
                id="room" 
                name="room" 
                className="form-control" 
                placeholder="e.g. AB4-501"
                value={formData.room}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="teacher">Teacher Initial</label>
              <input 
                type="text" 
                id="teacher" 
                name="teacher" 
                className="form-control" 
                placeholder="e.g. SR"
                value={formData.teacher}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-danger" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              Save Class
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
