import React from 'react';
import { MoodProvider, useMood } from './context/MoodContext';
import MoodDetector from './components/MoodDetector';
import AdaptiveCard from './components/AdaptiveCard';
import { clsx } from 'clsx';

const MoodStatusPill = ({ mood, confidence }) => {
  const styles = {
    neutral: "bg-slate-800/50 text-slate-300 border-slate-700",
    frustrated: "bg-red-900/30 text-red-200 border-red-800",
    focused: "bg-indigo-900/30 text-indigo-200 border-indigo-800",
    confused: "bg-purple-900/30 text-purple-200 border-purple-800",
  };

  return (
    <div className={clsx(
      "flex items-center gap-3 px-4 py-2 rounded-full border backdrop-blur-md transition-all duration-500",
      styles[mood] || styles.neutral
    )}>
      <div className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-current"></span>
      </div>
      <span className="text-sm font-medium tracking-wide uppercase">
        {mood} <span className="opacity-60">| {(confidence * 100).toFixed(0)}%</span>
      </span>
    </div>
  );
};

const TaskList = () => {
  const [tasks, setTasks] = React.useState([
    { id: 1, text: 'Complete project proposal', completed: false },
    { id: 2, text: 'Review team updates', completed: false },
    { id: 3, text: 'Schedule weekly sync', completed: false },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          onClick={() => toggleTask(task.id)}
          className={clsx(
            "flex items-center gap-3 transition-colors cursor-pointer group select-none",
            task.completed ? "text-white/30 line-through" : "text-white/70 hover:text-white"
          )}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && toggleTask(task.id)}
        >
          <div className={clsx(
            "w-1.5 h-1.5 rounded-full transition-colors",
            task.completed ? "bg-white/20" : "bg-white/30 group-hover:bg-sky-400"
          )} />
          {task.text}
        </li>
      ))}
    </ul>
  );
};

const MainContent = () => {
  const { mood } = useMood();

  // Dynamic background styles based on mood
  const backgroundStyle = {
    '--bg-primary': `var(--color-mood-${mood}-bg)`,
    '--bg-secondary': `var(--color-mood-${mood}-accent)`,
  };

  return (
    <div
      className="min-h-screen text-white transition-colors duration-700 p-6 md:p-12 font-sans"
      style={backgroundStyle}
    >
      <header className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-center gap-6 animate-[fadeIn_0.5s_ease-out_forwards]">
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Mood</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-600">AI</span>
          </h1>
          <p className="text-lg text-white/60 font-light">
            Adaptive Interface System
          </p>
        </div>

        <MoodStatusPill mood={mood} confidence={0.85} />
      </header>

      <main className={clsx(
        "max-w-7xl mx-auto grid gap-8 transition-all duration-700 ease-out",
        mood === 'focused' ? "grid-cols-1 max-w-3xl" :
          mood === 'frustrated' ? "grid-cols-1 md:grid-cols-2 gap-12" :
            "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      )}>
        <AdaptiveCard title="Dashboard Overview" delay="0ms">
          <p className="text-white/80 leading-relaxed">
            Welcome back. Your workspace has automatically adjusted to your current emotional state to optimize productivity and comfort.
          </p>
        </AdaptiveCard>

        <AdaptiveCard title="Recent Tasks" delay="100ms">
          <TaskList />
        </AdaptiveCard>

        <AdaptiveCard title="System Status" delay="200ms">
          <div className="flex items-center gap-3">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-emerald-400 font-medium">All systems operational</span>
          </div>
          <div className="mt-4 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500/50 w-3/4 rounded-full animate-pulse" />
          </div>
        </AdaptiveCard>

        {mood !== 'focused' && (
          <>
            <AdaptiveCard title="Notifications" delay="300ms">
              <div className="flex items-start gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="h-8 w-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-300">
                  @
                </div>
                <div>
                  <p className="text-sm font-medium text-white/90">Design Team</p>
                  <p className="text-xs text-white/50 mt-0.5">New assets available for review</p>
                </div>
              </div>
            </AdaptiveCard>

            <AdaptiveCard title="Analytics" delay="400ms">
              <div className="h-32 w-full flex items-end justify-between gap-2 px-2">
                {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                  <div
                    key={i}
                    className="w-full bg-white/10 hover:bg-sky-400/50 transition-all duration-300 rounded-t-sm"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </AdaptiveCard>
          </>
        )}
      </main>

      <MoodDetector />
    </div>
  );
};

function App() {
  return (
    <MoodProvider>
      <MainContent />
    </MoodProvider>
  );
}

export default App;
