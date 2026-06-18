import { useState } from "react"
import "../styles/ExperienceForm.css"

function Experience({ data, setData }) {
  const [isEditing, setIsEditing] = useState(true)

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setIsEditing(false)
  }

  function handleEdit() {
    setIsEditing(true)
  }

  return (
    <div className="section">
      <h2 className="heading">Practical Experience</h2>

      {isEditing ? (
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Company Name:</label>
            <input type="text" name="company" value={data.company} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Position Title:</label>
            <input type="text" name="position" value={data.position} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Main Responsibilities:</label>
            <textarea name="responsibilities" value={data.responsibilities} onChange={handleChange} />
          </div>
          <div className="field">
            <label>From:</label>
            <input type="text" name="from" value={data.from} onChange={handleChange} />
          </div>
          <div className="field">
            <label>To:</label>
            <input type="text" name="to" value={data.to} onChange={handleChange} />
          </div>
          <button className="btnSubmit" type="submit">Submit</button>
        </form>
      ) : (
        <div className="display">
          <p><strong>Company:</strong> {data.company}</p>
          <p><strong>Position:</strong> {data.position}</p>
          <p><strong>Responsibilities:</strong> {data.responsibilities}</p>
          <p><strong>From:</strong> {data.from}</p>
          <p><strong>To:</strong> {data.to}</p>
          <button className="btnEdit" onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  )
}

export default Experience
