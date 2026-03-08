
import { useState, useContext} from 'react';
import {TaskContext} from '../context/TaskContext'
function TaskForm() {
  
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const { createTask } = useContext(TaskContext)


  const handleSubmit = (e) => {
    e.preventDefault()
    createTask({ title, description })
    setTitle("")
    setDescription("")
  }

  return (
   <div className="mx-auto max-w-2xl rounded-2xl bg-zinc-900 p-8 shadow-2xl ring-1 ring-zinc-800">
     <form onSubmit={handleSubmit} className='bg-slate-800 p-10 mb-4 space-y-4'>
      <h1 className="mb-6 text-3xl font-bold text-white">Crea tu tarea</h1>
      <input
        placeholder='Escribe tu tarea'
        onChange={(e)=>setTitle(e.target.value)}
        value={title}
        autoFocus
         className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-white placeholder:text-zinc-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
      />
      <textarea
  placeholder='Escriba la descripcion de la tarea'
  onChange={(e) => setDescription(e.target.value)}
  value={description}
  rows={3}
    className="w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-white placeholder:text-zinc-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        ></textarea>
      <button
          type="submit"
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98]"
        >
        Guardar
      </button>
    </form>
   </div>
  );
}

export default TaskForm