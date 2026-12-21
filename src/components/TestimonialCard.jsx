
function TestimonialCard({ quote, name, course, initials }) {
    return (
      <article className="testimonial-card">
        <div className="testimonial-stars">★★★★★</div>
  
        <p className="testimonial-quote">"{quote}"</p>
  
        <div className="testimonial-student">
          <div className="student-avatar">{initials}</div>
  
          <div>
            <h3>{name}</h3>
            <span>{course}</span>
          </div>
        </div>
      </article>
    )
  }
  
  export default TestimonialCard
  