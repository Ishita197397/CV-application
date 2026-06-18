import { useState } from 'react'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/EducationForm'
import Experience from './components/ExperienceForm'
import CVPreview from './components/CVPreview'

const App = () => {
  const [generalInfo, setGeneralInfo] = useState({ name: "", email: "", phone: "" })
  const [education, setEducation] = useState({ school: "", study: "", date: "" })
  const [experience, setExperience] = useState({ company: "", position: "", responsibilities: "", from: "", to: "" })
  const [showPreview, setShowPreview] = useState(false)

  return (
    <div className="cv-wrapper">
      {showPreview ? (
        <>
          <CVPreview generalInfo={generalInfo} education={education} experience={experience} />
          <button className="btnBack" onClick={() => setShowPreview(false)}>Back to Edit</button>
        </>
      ) : (
        <>
          <GeneralInfo data={generalInfo} setData={setGeneralInfo} />
          <Education data={education} setData={setEducation} />
          <Experience data={experience} setData={setExperience} />
          <button className="btnViewCV" onClick={() => setShowPreview(true)}>View CV</button>
        </>
      )}
    </div>
  )
}

export default App
