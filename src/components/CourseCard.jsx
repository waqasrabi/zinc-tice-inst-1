
function CourseCard({ category, icon, title, description, duration, level }) {
    return (
      <article className="course-card">
        <div className="course-card-top">
          <span className="course-icon">{icon}</span>
          <span className="course-category">{category}</span>
        </div>
  
        <h3>{title}</h3>
  
        <p className="course-description">{description}</p>
  
        <div className="course-details">
          <span>🕒 {duration}</span>
          <span>📖 {level}</span>
        </div>
  
        <a href="#contact" className="course-link">
          Enquire Now →
        </a>
      </article>
    )
  }
  
  export default CourseCard
  