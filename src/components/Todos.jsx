import { useDispatch, useSelector } from "react-redux";
import { removeTodo, toggleTodo } from "../features/todo/todoSlice";

const Todos = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 px-4 text-center border border-dashed border-zinc-800/60 rounded-2xl bg-zinc-950/10">
        <div className="p-3 bg-zinc-950/20 rounded-2xl border border-zinc-800/40 text-zinc-500 mb-3">
          <svg
            className="w-6 h-6 text-zinc-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"
            />
          </svg>
        </div>
        <p className="text-zinc-400 font-semibold text-xs tracking-wide uppercase">
          All tasks done
        </p>
        <p className="text-zinc-600 text-xs mt-1">
          Add a new task to get started!
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2.5 max-h-75 overflow-y-auto pr-1 no-scrollbar">
      {todos.map((todo) => (
        <li
          className="group flex justify-between items-center bg-zinc-950/20 border border-zinc-800/50 hover:border-zinc-800 rounded-2xl p-3.5 transition-all duration-300 gap-3 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-500/2"
          key={todo.id}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={() => dispatch(toggleTodo(todo.id))}
              className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 ${
                todo.completed
                  ? "bg-purple-500 border-purple-500 text-white"
                  : "border-zinc-700 hover:border-purple-400 bg-zinc-950/30"
              }`}
            >
              {todo.completed && (
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </button>
            <span
              className={`text-sm select-none wrap-break-word flex-1 transition-all duration-300 ${
                todo.completed
                  ? "text-zinc-500 line-through decoration-zinc-600"
                  : "text-zinc-200"
              }`}
            >
              {todo.text}
            </span>
          </div>
          <button
            className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 text-zinc-500 hover:text-red-400 p-1.5 hover:bg-zinc-800/40 rounded-xl transition-all duration-300 cursor-pointer shrink-0"
            onClick={() => dispatch(removeTodo(todo.id))}
            title="Delete task"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Todos;
