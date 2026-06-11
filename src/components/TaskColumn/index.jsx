import TaskCard from '../TaskCard'

import './index.css'

const TaskColumn = props => {
  const {title, tasks} = props

  return (
    <div className="task-column">
      <div className="column-header">
        <h2>
          {title} ({tasks.length})
        </h2>
      </div>

      {tasks.length === 0 ? (
        <p className="empty-state">
          No tasks here
        </p>
      ) : (
        tasks.map(eachTask => (
          <TaskCard
            key={eachTask.id}
            taskDetails={eachTask}
          />
        ))
      )}
    </div>
  )
}

export default TaskColumn