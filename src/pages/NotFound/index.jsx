import {Link} from 'react-router-dom'

import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/not-found-blog-img.png"
      alt="not found"
      className="not-found-image"
    />

    <h1 className="not-found-heading">
      Page Not Found
    </h1>

    <p className="not-found-description">
      We are sorry, the page you requested could not be found.
    </p>

    <Link to="/dashboard">
      <button
        type="button"
        className="back-button"
      >
        Back to Dashboard
      </button>
    </Link>
  </div>
)

export default NotFound