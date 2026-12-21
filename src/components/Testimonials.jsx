
import TestimonialCard from './TestimonialCard.jsx'

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: 'The teachers explain difficult topics in a simple way. My confidence and understanding have improved significantly.',
      name: 'Ayesha Khan',
      course: 'Pre-Medical Student',
      initials: 'AK'
    },
    {
      id: 2,
      quote: 'A supportive learning environment and well-organised classes helped me stay focused on my academic goals.',
      name: 'Ahmed Ali',
      course: 'Pre-Engineering Student',
      initials: 'AA'
    },
    {
      id: 3,
      quote: 'I appreciate the individual attention and guidance. The learning experience has been very encouraging.',
      name: 'Sara Ahmed',
      course: 'English Language Student',
      initials: 'SA'
    }
  ]

  return (
    <section className="testimonials">
      <div className="section-heading">
        <p>STUDENT EXPERIENCES</p>
        <h2>What Our Students Say</h2>
        <span>
          Discover how a supportive learning environment can make a difference.
        </span>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            quote={testimonial.quote}
            name={testimonial.name}
            course={testimonial.course}
            initials={testimonial.initials}
          />
        ))}
      </div>
    </section>
  )
}

export default Testimonials
