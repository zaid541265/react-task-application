
import { useContext } from "react"
import { TaskContext } from "../context/TaskContext"

function TaskCard({task}) {
  const { deleteTask } = useContext(TaskContext)

  return (
    <div className="rounded-2xl bg-sky-950 p-5 shadow-lg ring-1 ring-sky-900 transition hover:-translate-y-1 hover:shadow-2xl">
      <h3 className="mb-2 text-2xl font-bold text-white break-words">
        {task.title}
      </h3>

      <p className="mb-5 text-sm leading-relaxed text-zinc-400 break-words">
        {task.description}
      </p>
          <button onClick={() => deleteTask(task.id)} className="rounded-xl bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-500"
>
            Eliminar
          </button>
        </div>
  )
}

export default TaskCard