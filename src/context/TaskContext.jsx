import {createContext, useContext, useEffect, useState} from 'react'

import initialTasks from '../data/initialTasks'

const TaskContext = createContext()

export const TaskProvider = ({children}) => {
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem('tasks')

    return storedTasks
      ? JSON.parse(storedTasks)
      : initialTasks
  })

  useEffect(() => {
    localStorage.setItem(
      'tasks',
      JSON.stringify(tasks),
    )
  }, [tasks])

  const addTask = newTask => {
    setTasks(prevTasks => [
      ...prevTasks,
      newTask,
    ])
  }

  const deleteTask = id => {
    setTasks(prevTasks =>
      prevTasks.filter(
        eachTask => eachTask.id !== id,
      ),
    )
  }

  const updateTask = updatedTask => {
    setTasks(prevTasks =>
      prevTasks.map(eachTask =>
        eachTask.id === updatedTask.id
          ? updatedTask
          : eachTask,
      ),
    )
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        updateTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export const useTasks = () => useContext(TaskContext)