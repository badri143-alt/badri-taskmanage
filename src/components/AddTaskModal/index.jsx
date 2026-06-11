import {useState} from 'react'
import Modal from 'react-modal'

import './index.css'

Modal.setAppElement('#root')

const AddTaskModal = props => {
  const {isOpen, onClose, onAddTask} = props

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [status, setStatus] = useState('todo')
  const [deadline, setDeadline] = useState('')

  const onSubmitForm = event => {
    event.preventDefault()

    if (
      !title ||
      !description ||
      !deadline
    ) {
      return
    }

    const newTask = {
      id: Date.now(),
      title,
      description,
      priority,
      status,
      deadline,
    }

    onAddTask(newTask)

    setTitle('')
    setDescription('')
    setPriority('medium')
    setStatus('todo')
    setDeadline('')

    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal-content"
      overlayClassName="modal-overlay"
    >
      <h2 className="modal-title">
        Add New Task
      </h2>

      <form onSubmit={onSubmitForm}>
        <div className="form-group">
          <label>TITLE</label>

          <input
            type="text"
            value={title}
            onChange={event =>
              setTitle(event.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>DESCRIPTION</label>

          <textarea
            rows="4"
            value={description}
            onChange={event =>
              setDescription(event.target.value)
            }
          />
        </div>

        <div className="form-group">
          <label>PRIORITY</label>

          <select
            value={priority}
            onChange={event =>
              setPriority(event.target.value)
            }
          >
            <option value="high">
              High
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="low">
              Low
            </option>
          </select>
        </div>

        <div className="form-group">
          <label>STATUS</label>

          <select
            value={status}
            onChange={event =>
              setStatus(event.target.value)
            }
          >
            <option value="todo">
              To Do
            </option>

            <option value="inprogress">
              In Progress
            </option>

            <option value="done">
              Done
            </option>
          </select>
        </div>

        <div className="form-group">
          <label>DEADLINE</label>

          <input
            type="date"
            value={deadline}
            onChange={event =>
              setDeadline(event.target.value)
            }
          />
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-btn"
          >
            Add Task
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AddTaskModal