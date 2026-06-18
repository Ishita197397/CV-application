import { useState } from "react"
import "../styles/EducationForm.css"

function Education({ data, setData }) {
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
      <h2 className="heading">Education</h2>

      {isEditing ? (
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>School Name:</label>
            <input type="text" name="school" value={data.school} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Title of Study:</label>
            <input type="text" name="study" value={data.study} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Date of Study:</label>
            <input type="text" name="date" value={data.date} onChange={handleChange} />
          </div>
          <button className="btnSubmit" type="submit">Submit</button>
        </form>
      ) : (
        <div className="display">
          <p><strong>School:</strong> {data.school}</p>
          <p><strong>Study:</strong> {data.study}</p>
          <p><strong>Date:</strong> {data.date}</p>
          <button className="btnEdit" onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  )
}

export default Education
