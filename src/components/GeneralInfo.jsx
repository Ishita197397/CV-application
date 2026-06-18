import { useState } from "react"
import "../styles/GeneralInfo.css"

function GeneralInfo({ data, setData }) {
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
      <h2 className="heading">General Information</h2>

      {isEditing ? (
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label>Name:</label>
            <input type="text" name="name" value={data.name} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Email:</label>
            <input type="email" name="email" value={data.email} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Phone:</label>
            <input type="tel" name="phone" value={data.phone} onChange={handleChange} />
          </div>
          <button className="btnSubmit" type="submit">Submit</button>
        </form>
      ) : (
        <div className="display">
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Phone:</strong> {data.phone}</p>
          <button className="btnEdit" onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  )
}

export default GeneralInfo
