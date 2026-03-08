import TaskList from './components/Tasklist'
import TaskForm from './components/TaskForm'
import { useState, useEffect } from 'react'

function App() {


  return (
    <>
     <main className="min-h-screen bg-zinc-950 text-white">
      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="mb-10">
          <TaskForm />
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-bold">Tus tareas</h2>
          <TaskList />
        </div>
      </div>
    </main>

    </>
  )
}

export default App