

function Footer() {
    return (
      <footer className="footer">
        <div className="footer-content">
  
          <div className="footer-brand">
            <div className="footer-logo">
              <span>Zinc-Tice</span>
              <small>Institute</small>
            </div>
  
            <p>
              Building knowledge, developing confidence and shaping
              brighter futures through quality education.
            </p>
          </div>
  
          <div className="footer-links">
            <h3>Quick Links</h3>
  
            <a href="#home">Home</a>
            <a href="#highlights">Why Us</a>
            <a href="#about-Institute">About</a>
            <a href="#courses">Courses</a>
            <a href="#admissions">Admissions</a>
          </div>
  
          <div className="footer-links">
            <h3>Contact</h3>
  
            <a href="#contact">Contact Us</a>
            <a href="#contact">Admissions Enquiry</a>
            <p>+92 300 1234567</p>
            <p>info@Zinc-TiceInstitute.example</p>
          </div>
  
        </div>
  
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Zinc-Tice Institute. All rights reserved.
          </p>
        </div>
      </footer>
    )
  }
  
  export default Footer
  