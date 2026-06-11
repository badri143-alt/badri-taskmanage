import './index.css'

const PriorityFilter = props => {
  const {priorityFilter, onChangePriority} = props

  return (
    <select
      className="priority-filter"
      value={priorityFilter}
      onChange={event => onChangePriority(event.target.value)}
    >
      <option value="all">All Priorities</option>
      <option value="high">High</option>
      <option value="medium">Medium</option>
      <option value="low">Low</option>
    </select>
  )
}

export default PriorityFilter