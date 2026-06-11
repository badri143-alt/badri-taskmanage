import {Link} from 'react-router-dom'
import {FaTrash} from 'react-icons/fa'

import {useTasks} from '../../context/TaskContext'

import './index.css'

const TaskCard = props => {
  const {taskDetails} = props

  const {
    id,
    title,
    description,
    priority,
    deadline,
  } = taskDetails

  const {deleteTask} = useTasks()

  const onDeleteTask = () => {
    deleteTask(id)
  }

  return (
    <div className="task-card">
      <div className="card-top">
        <span className={`priority-badge ${priority}`}>
          {priority}
        </span>

        <button
          type="button"
          className="delete-btn"
          onClick={onDeleteTask}
        >
          <FaTrash />
        </button>
      </div>

      <Link
        to={`/task/${id}`}
        className="task-link"
      >
        <h3 className="task-title">{title}</h3>
      </Link>

      <p className="task-description">
        {description}
      </p>

      <p className="deadline">
        Due: {deadline}
      </p>
    </div>
  )
}

export default TaskCard