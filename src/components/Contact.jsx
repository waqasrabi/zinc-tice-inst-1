
import { useState } from 'react'

function Contact() {
  const [status, setStatus] = useState({
    type: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  
async function handleSubmit(event) {
  event.preventDefault()

  const form = event.currentTarget
  const formData = new FormData(form)

  setIsSubmitting(true)
  setStatus({ type: '', message: '' })

  try {

    // we can do this formspree through normal action method like we did in zinclyn2 and profile 
    // contacts forms but we now doing formspree endpoint with react code so we can get extra
    // features like prinitng messages eg form is submitting.. using usestates 
    const response = await fetch(
      'https://formspree.io/f/xvkrwgbp',
      {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Something went wrong.')
    }

    setStatus({
      type: 'success',
      message: 'Thank you! Your enquiry has been sent successfully.'
    })

    form.reset()

  } catch (error) {
    setStatus({
      type: 'error',
      message: error.message || 'Unable to send your enquiry.'
    })

  } finally {
    setIsSubmitting(false)
  }
}

  return (
    <section className="contact" id="contact">
      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>We'd Love to Hear From You</h2>
        <span>
          Have questions about admissions or courses? Contact our team.
        </span>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>
            Our team is here to help you find the right learning opportunity.
          </p>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h4>Our Location</h4>
              <p>Institute Address,  City</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h4>Phone Number</h4>
              <p>+92 300 1234567</p>
            </div>
          </div>

          <div className="contact-item">
            <span>✉️</span>
            <div>
              <h4>Email Address</h4>
              <p>info@Zincticeinst.example</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h3>Send Us an Enquiry</h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
            />

            <select name="course" defaultValue="" required>
              <option value="" disabled>Select a Course</option>
              <option value="Pre-Medical">Pre-Medical</option>
              <option value="Pre-Engineering">Pre-Engineering</option>
              <option value="Computer Science">Computer Science</option>
              <option value="English Language">English Language</option>
            </select>

            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              required
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Enquiry'}
            </button>
          </form>

          {status.message && (
            <p className={`form-status ${status.type}`} role="status">
              {status.message}
            </p>
          )}

          <p className="form-note">
            Your enquiry will be processed by the institute.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
