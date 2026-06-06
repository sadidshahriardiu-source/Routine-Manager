import { Clock, MapPin, User, Edit2, Trash2 } from 'lucide-react';

export default function RoutineItem({ routine, onEdit, onDelete }) {
  // Format time beautifully, e.g. "09:00" to "9:00 AM" (Optional enhancement)
  const formatTime = (time) => {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    let h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12; 
    return `${h}:${minutes} ${ampm}`;
  };

  return (
    <div className="routine-item glass-panel">
      <div className="routine-info">
        <div className="routine-time">
          <Clock size={16} />
          <span>{formatTime(routine.time)}</span>
        </div>
        <div className="routine-course truncate" title={`${routine.courseCode} - ${routine.courseTitle}`}>
          {routine.courseCode} - {routine.courseTitle}
        </div>
        <div className="routine-details">
          <div className="detail-item" title="Room Number">
            <MapPin size={14} />
            <span>{routine.room}</span>
          </div>
          <div className="detail-item" title="Teacher Initial">
            <User size={14} />
            <span>{routine.teacher}</span>
          </div>
        </div>
      </div>
      
      <div className="routine-actions">
        <button 
          className="btn-icon" 
          onClick={() => onEdit(routine)}
          aria-label="Edit routine"
          title="Edit"
        >
          <Edit2 size={18} />
        </button>
        <button 
          className="btn-icon" 
          onClick={() => onDelete(routine.id)}
          aria-label="Delete routine"
          title="Delete"
        >
          <Trash2 size={18} className="text-danger" color="var(--danger)" />
        </button>
      </div>
    </div>
  );
}
