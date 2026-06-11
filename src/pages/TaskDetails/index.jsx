import {useParams, useNavigate} from 'react-router-dom'

import {useTasks} from '../../context/TaskContext'

import './index.css'

const TaskDetails = () => {
  const {id} = useParams()
  const navigate = useNavigate()

  const {tasks} = useTasks()

  const task = tasks.find(
    eachTask => eachTask.id.toString() === id,
  )

  if (!task) {
    return (
      <div className="task-details-container">
        <h1>Task Not Found</h1>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate('/dashboard')}
        >
          Back
        </button>
      </div>
    )
  }

  const {
    title,
    description,
    priority,
    status,
    deadline,
  } = task

  return (
    <div className="task-details-container">
      <div className="task-details-card">
        <h1 className="task-heading">
          {title}
        </h1>

        <div className="task-meta">
          <span className={`badge ${priority}`}>
            {priority}
          </span>

          <span className="status">
            {status}
          </span>
        </div>

        <h3>Description</h3>

        <p className="description">
          {description}
        </p>

        <h3>Deadline</h3>

        <p className="deadline">
          {deadline}
        </p>

        <button
          type="button"
          className="back-btn"
          onClick={() => navigate('/dashboard')}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  )
}

export default TaskDetails