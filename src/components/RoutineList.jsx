import { CalendarX2 } from 'lucide-react';
import RoutineItem from './RoutineItem';

export default function RoutineList({ routines, onEdit, onDelete }) {
  if (!routines || routines.length === 0) {
    return (
      <div className="empty-state glass-panel">
        <CalendarX2 size={48} strokeWidth={1} />
        <div>
          <h3>No classes scheduled</h3>
          <p>You have a free day! Or click the + button to add a class.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="routine-list">
      {routines.map((routine) => (
        <RoutineItem 
          key={routine.id} 
          routine={routine} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}
