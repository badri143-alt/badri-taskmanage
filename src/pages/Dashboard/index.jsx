import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {useAuth} from '../../context/AuthContext'

import {useTasks} from '../../context/TaskContext'

import Sidebar from '../../components/Sidebar'
import Header from '../../components/Header'
import SearchBar from '../../components/SearchBar'
import TaskColumn from '../../components/TaskColumn'
import PriorityFilter from '../../components/PriorityFilter'
import AddTaskModal from '../../components/AddTaskModal'

import './index.css'

const Dashboard = () => {
  const [searchInput, setSearchInput] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const {tasks, addTask} = useTasks()
  const [showModal, setShowModal] = useState(false)

  
  const navigate = useNavigate()

  const {logout} = useAuth()

const onLogout = () => {
  logout()
  navigate('/login', {replace: true})
}

  const onOpenModal = () => {
  setShowModal(true)
}

const onCloseModal = () => {
  setShowModal(false)
}

  const filteredTasks = tasks.filter(eachTask => {
  const matchesSearch = eachTask.title
    .toLowerCase()
    .includes(searchInput.toLowerCase())

  const matchesPriority =
    priorityFilter === 'all'
      ? true
      : eachTask.priority === priorityFilter

  return matchesSearch && matchesPriority
})

  const todoTasks = filteredTasks.filter(
    eachTask => eachTask.status === 'todo',
  )

  const inProgressTasks = filteredTasks.filter(
    eachTask => eachTask.status === 'inprogress',
  )

  const doneTasks = filteredTasks.filter(
    eachTask => eachTask.status === 'done',
  )

  return (
    <div className="dashboard-page">
      <Sidebar
        onOpenModal={onOpenModal}
        onLogout={onLogout}
      />

      <div className="dashboard-content">
        <Header />

        <div className="filters-container">
  <SearchBar
    searchInput={searchInput}
    onChangeSearch={setSearchInput}
  />

  <PriorityFilter
    priorityFilter={priorityFilter}
    onChangePriority={setPriorityFilter}
  />
</div>

        <div className="columns-container">
          <TaskColumn
            title="To Do"
            tasks={todoTasks}
          />

          <TaskColumn
            title="In Progress"
            tasks={inProgressTasks}
          />

          <TaskColumn
            title="Done"
            tasks={doneTasks}
          />
        </div>
        <AddTaskModal
            isOpen={showModal}
            onClose={onCloseModal}
            onAddTask={addTask}
        />
      </div>
    </div>
  )
}

export default Dashboard