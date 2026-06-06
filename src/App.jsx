import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import './App.css';
import DaySelector from './components/DaySelector';
import RoutineList from './components/RoutineList';
import RoutineForm from './components/RoutineForm';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function App() {
  const [routines, setRoutines] = useState([]);
  const [selectedDay, setSelectedDay] = useState('Sunday');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedRoutines = localStorage.getItem('diu-routines');
    if (savedRoutines) {
      try {
        setRoutines(JSON.parse(savedRoutines));
      } catch (e) {
        console.error("Failed to parse routines from local storage");
      }
    }
  }, []);

  // Save to local storage whenever routines change
  useEffect(() => {
    localStorage.setItem('diu-routines', JSON.stringify(routines));
  }, [routines]);

  const handleAddRoutine = (newRoutine) => {
    setRoutines([...routines, { ...newRoutine, id: Date.now().toString() }]);
    setIsModalOpen(false);
  };

  const handleUpdateRoutine = (updatedRoutine) => {
    setRoutines(routines.map(r => r.id === updatedRoutine.id ? updatedRoutine : r));
    setIsModalOpen(false);
    setEditingRoutine(null);
  };

  const handleDeleteRoutine = (id) => {
    setRoutines(routines.filter(r => r.id !== id));
  };

  const openEditModal = (routine) => {
    setEditingRoutine(routine);
    setIsModalOpen(true);
  };

  const closeForm = () => {
    setIsModalOpen(false);
    setEditingRoutine(null);
  };

  const filteredRoutines = routines
    .filter(r => r.day === selectedDay)
    .sort((a, b) => {
      // Simple time sort (assuming HH:MM format or similar, can be improved)
      return a.time.localeCompare(b.time);
    });

  return (
    <div className="app-container">
      <header className="header">
        <h1>DIU Routine Manager</h1>
        <p>Your sleek daily class schedule</p>
      </header>

      <main>
        <DaySelector 
          days={DAYS} 
          selectedDay={selectedDay} 
          onSelectDay={setSelectedDay} 
        />

        <RoutineList 
          routines={filteredRoutines} 
          onEdit={openEditModal}
          onDelete={handleDeleteRoutine}
        />
      </main>

      <div className="fab-container">
        <button 
          className="fab" 
          onClick={() => setIsModalOpen(true)}
          aria-label="Add Routine"
        >
          <Plus size={24} />
        </button>
      </div>

      {isModalOpen && (
        <RoutineForm 
          routine={editingRoutine} 
          selectedDay={selectedDay}
          days={DAYS}
          onSave={editingRoutine ? handleUpdateRoutine : handleAddRoutine}
          onClose={closeForm}
        />
      )}
    </div>
  );
}

export default App;
