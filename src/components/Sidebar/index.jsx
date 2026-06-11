import {FaTasks, FaPlus, FaSignOutAlt} from 'react-icons/fa'

import './index.css'

const Sidebar = props => {
  const {onOpenModal, onLogout} = props

  return (
    <aside className="sidebar">
      <div>
        <div className="logo-container">
          <FaTasks className="logo-icon" />
          <h1 className="logo-text">Task Manager</h1>
        </div>
      </div>

      <div className="sidebar-actions">
        <button
          type="button"
          className="add-task-btn"
          onClick={onOpenModal}
        >
          <FaPlus />
          Add Task
        </button>

        <button
          type="button"
          className="logout-btn"
          onClick={onLogout}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar