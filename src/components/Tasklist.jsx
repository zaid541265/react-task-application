import TaskCard from "./TaskCard"
import {useContext} from 'react'
import { TaskContext } from "../context/TaskContext"


function Tasklist() {
  const { tasks } = useContext(TaskContext)

  if (tasks.length === 0) {
    return <p className="text-center text-zinc-400">
        No hay tareas todavía.
      </p>
  }

  return (
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  )
}

export default Tasklist