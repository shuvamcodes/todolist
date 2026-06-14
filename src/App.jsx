import { useState, useEffect } from 'react';

// Hardcoded Exam Timetable (Purely for visual reference)
const MY_EXAM_SCHEDULE = [
  { date: '2026-06-25', code: 'PCC-CS601', name: 'Database Management Systems', time: '2:00 PM - 5:00 PM' },
  { date: '2026-06-29', code: 'PCC-CS602', name: 'Computer Networks', time: '2:00 PM - 5:00 PM' },
  { date: '2026-07-01', code: 'PEC-IT601D', name: 'Image Processing', time: '2:00 PM - 5:00 PM' },
  { date: '2026-07-03', code: 'PEC-IT602B', name: 'Data Warehousing and Data Mining', time: '2:00 PM - 5:00 PM' },
  { date: '2026-07-06', code: 'OEC-IT601A', name: 'Numerical Methods', time: '2:00 PM - 5:00 PM' },
  { date: '2026-07-08', code: 'DS601', name: 'Research Methodology', time: '2:00 PM - 5:00 PM' },
];

function App() {
  const [taskMap, setTaskMap] = useState(() => {
    const saved = localStorage.getItem('realtime_workspace_tasks');
    return saved ? JSON.parse(saved) : {};
  });

  const [selectedDate, setSelectedDate] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  
  const [taskInput, setTaskInput] = useState('');

  // Live clock trigger state
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    localStorage.setItem('realtime_workspace_tasks', JSON.stringify(taskMap));
  }, [taskMap]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentTasks = taskMap[selectedDate] || [];

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now(),
      text: taskInput.trim(),
      completed: false,
    };

    setTaskMap(prev => ({
      ...prev,
      [selectedDate]: [...(prev[selectedDate] || []), newTask]
    }));
    
    setTaskInput('');
  };

  const toggleTask = (id) => {
    setTaskMap(prev => ({
      ...prev,
      [selectedDate]: prev[selectedDate].map(t => 
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    }));
  };

  const deleteTask = (id) => {
    setTaskMap(prev => ({
      ...prev,
      [selectedDate]: prev[selectedDate].filter(t => t.id !== id)
    }));
  };

  const totalTasks = currentTasks.length;
  const completedTasks = currentTasks.filter(t => t.completed).length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getInlineCalendarDays = () => {
    const [year, month, day] = selectedDate.split('-').map(Number);
    const baseDate = new Date(year, month - 1, day);
    const daysArray = [];

    for (let i = -3; i <= 3; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      daysArray.push({
        formatted: `${yyyy}-${mm}-${dd}`,
        dayName: d.toLocaleString('default', { weekday: 'short' }),
        dayNum: d.getDate(),
      });
    }
    return daysArray;
  };

  const formatFriendlyDate = (dateStr) => {
    const parts = dateStr.split('-');
    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    return dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#070a13] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-[#070a13] to-[#030408] p-4 md:p-8 flex flex-col items-center justify-start antialiased text-slate-200 font-sans gap-8">
      
      <div className="w-full max-w-6xl bg-slate-900/30 border border-slate-800/50 rounded-3xl p-6 backdrop-blur-md shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black text-slate-500 tracking-widest uppercase block mb-0.5">Reference Desk</span>
            <h2 className="text-xl font-black text-slate-100 tracking-tight">6th Sem Examination Schedule</h2>
          </div>
          <span className="text-[10px] bg-slate-800/80 border border-slate-700/50 text-slate-400 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Static View Mode
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MY_EXAM_SCHEDULE.map((exam) => (
            <div key={exam.date} className="p-4 rounded-2xl bg-slate-950/30 border border-slate-800/40 text-left flex flex-col justify-between relative group overflow-hidden opacity-85 hover:opacity-100 transition-opacity">
              <div>
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className="text-[10px] font-black tracking-wider px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400">{exam.code}</span>
                  <span className="text-xs font-bold text-indigo-400/80 tracking-tight">{formatFriendlyDate(exam.date)}</span>
                </div>
                <h4 className="text-sm font-bold text-slate-300 line-clamp-1">{exam.name}</h4>
              </div>
              <div className="mt-4 pt-2.5 border-t border-slate-800/40 flex justify-between items-center text-[11px] text-slate-500 font-medium">
                <span>🕒 {exam.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-6xl bg-[#0f1626]/90 border border-slate-800/60 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-md grid grid-cols-1 lg:grid-cols-12">
        
        <div className="lg:col-span-5 bg-gradient-to-b from-indigo-950/40 via-slate-900/60 to-slate-950/40 p-6 flex flex-col justify-between border-r border-slate-800/40 min-h-[300px] lg:min-h-full">
          <div className="w-full space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] font-black text-indigo-400 tracking-widest uppercase block mb-1">Target Engine</span>
                <h3 className="text-xl font-black text-white tracking-tight">Schedule Hub</h3>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-bold text-emerald-400 block tracking-widest uppercase animate-pulse">● System Live</span>
                <span className="text-xs font-mono font-bold text-slate-400">{currentTime.toLocaleTimeString()}</span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Timeline Stream</p>
              <div className="grid grid-cols-7 gap-1.5 bg-slate-950/60 p-2 rounded-2xl border border-slate-800/60">
                {getInlineCalendarDays().map((day) => {
                  const isCurrentSelection = selectedDate === day.formatted;
                  return (
                    <button key={day.formatted} type="button" onClick={() => setSelectedDate(day.formatted)} className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${isCurrentSelection ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-950 scale-105 border border-indigo-500' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}>
                      <span className="text-[9px] uppercase font-bold tracking-tighter opacity-60">{day.dayName}</span>
                      <span className="text-sm font-black mt-0.5">{day.dayNum}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-950/40 p-3.5 rounded-2xl border border-slate-800/60 flex flex-col gap-2">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1">📅 Scope Alternative Month / Date:</span>
              <input type="date" value={selectedDate} onChange={(e) => { if (e.target.value) setSelectedDate(e.target.value); }} className="w-full bg-[#070a13] text-indigo-300 text-xs font-bold rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-indigo-500 color-scheme-dark cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/60 w-full">
            <div className="flex justify-between items-center text-xs text-slate-400 font-bold mb-2 uppercase tracking-wide">
              <span>{formatFriendlyDate(selectedDate)} Metrics</span>
              <span className="text-indigo-400">{completionPercentage}% Target Block</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-800">
              <div className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-500 ease-out" style={{ width: `${completionPercentage}%` }}></div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 md:p-8 bg-[#090d16] flex flex-col justify-between">
          <div>
            <div className="mb-6 p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex gap-3 items-center">
              <span className="text-sm">🎯</span>
              <p className="text-xs font-semibold text-indigo-300">Active focal workspace window: <span className="text-white font-bold">{formatFriendlyDate(selectedDate)}</span></p>
            </div>

            <form onSubmit={handleAddTask} className="mb-6 flex gap-2">
              <input type="text" placeholder="Assign task objective description..." value={taskInput} onChange={(e) => setTaskInput(e.target.value)} className="flex-1 bg-[#050811] border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all" />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-xl text-xs transition-all shadow-lg shadow-indigo-950/50">Add Task</button>
            </form>

            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {totalTasks === 0 ? (
                <div className="text-center py-12 bg-[#050811]/40 rounded-2xl border border-dashed border-slate-800/60">
                  <p className="text-slate-500 text-xs tracking-wide italic">No active task vectors mapped for this date framework.</p>
                </div>
              ) : (
                currentTasks.map((task) => (
                  <div key={task.id} className={`group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-150 ${task.completed ? 'bg-slate-950/20 border-slate-900/40 opacity-40' : 'bg-[#050811]/90 border-slate-800/60 hover:border-slate-700/80 shadow-sm'}`}>
                    <div className="flex items-center gap-3.5 cursor-pointer flex-1 min-w-0" onClick={() => toggleTask(task.id)}>
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all flex-shrink-0 ${task.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-700'}`}>
                        {task.completed && <svg className="w-3.5 h-3.5 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>}
                      </div>
                      <p className={`text-sm truncate font-semibold select-none tracking-wide ${task.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>{task.text}</p>
                    </div>
                    <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-rose-400 transition-all p-1 ml-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-[#050811] px-8 py-3.5 border-t border-slate-900 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-500 rounded-b-3xl">
            <span>Control Core</span>
            <div className="flex gap-4">
              <span className="text-indigo-400">{totalTasks - completedTasks} Active</span>
              <span className="text-emerald-400">{completedTasks} Done</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;