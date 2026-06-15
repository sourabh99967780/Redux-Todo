import { useSelector } from "react-redux";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  const todos = useSelector((state) => state.todos);
  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 overflow-hidden bg-zinc-950 font-sans">
      {/* Background Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-purple-600/10 blur-3xl animate-float pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-indigo-600/10 blur-3xl animate-float-delayed pointer-events-none"></div>

      {/* Main Glassmorphic Card */}
      <div className="relative z-10 w-full max-w-md bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/80 rounded-3xl shadow-2xl p-5 sm:p-7 flex flex-col gap-5">
        {/* Header */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-linear-to-tr from-purple-500 to-indigo-500 rounded-xl shadow-lg shadow-purple-500/10">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight bg-linear-to-r from-purple-400 via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              TaskFlow
            </h1>
          </div>
          <p className="text-xs text-zinc-400 font-medium">
            Manage your daily tasks with a smooth Redux flow.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-3.5 p-3.5 bg-zinc-950/30 rounded-2xl border border-zinc-800/50">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
              Completed
            </span>
            <span className="text-xl font-bold text-zinc-100 mt-0.5 flex items-baseline gap-1">
              {completedTodos}
              <span className="text-xs font-medium text-zinc-500">
                / {totalTodos}
              </span>
            </span>
          </div>
          <div className="flex flex-col justify-end items-end text-right">
            <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
              Completion
            </span>
            <span className="text-xl font-bold text-purple-400 mt-0.5">
              {totalTodos > 0
                ? Math.round((completedTodos / totalTodos) * 100)
                : 0}
              %
            </span>
          </div>
          {/* Progress Bar */}
          <div className="col-span-2 w-full bg-zinc-850 h-1.5 rounded-full overflow-hidden mt-0.5">
            <div
              className="bg-linear-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Add Todo */}
        <AddTodo />

        {/* Todos list */}
        <Todos />
      </div>
    </div>
  );
}

export default App;
