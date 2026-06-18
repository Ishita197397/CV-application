import "../styles/CVPreview.css"

function CVPreview({ generalInfo, education, experience }) {
  return (
    <div className="preview">
      <div className="header">
        <h1 className="name">{generalInfo.name || "Your Name"}</h1>
        <p className="contact">
          {generalInfo.email && <>{generalInfo.email} <span>|</span> </>}
          {generalInfo.phone}
        </p>
      </div>

      {education.school && (
        <div className="previewSection">
          <h2 className="previewHeading">Education</h2>
          <div className="previewItem">
            <strong>{education.school}</strong>
            {education.study && <p className="sub">{education.study}</p>}
            {education.date && <p className="sub">{education.date}</p>}
          </div>
        </div>
      )}

      {experience.company && (
        <div className="previewSection">
          <h2 className="previewHeading">Experience</h2>
          <div className="previewItem">
            <strong>{experience.company}</strong>
            {experience.position && <p className="sub">{experience.position}</p>}
            {experience.responsibilities && <p className="sub">{experience.responsibilities}</p>}
            {(experience.from || experience.to) && (
              <p className="sub">{experience.from} — {experience.to}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default CVPreview
