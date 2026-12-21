
import CourseCard from './CourseCard.jsx'

function Courses() {
  const courses = [
    {
      id: 1,
      category: 'Science',
      icon: '🔬',
      title: 'Pre-Medical',
      description: 'Build a strong foundation in Biology, Chemistry and Physics with expert academic guidance.',
      duration: '12 Months',
      level: 'Intermediate'
    },
    {
      id: 2,
      category: 'Science',
      icon: '💻',
      title: 'Pre-Engineering',
      description: 'Develop problem-solving skills and master Mathematics, Physics and Chemistry.',
      duration: '12 Months',
      level: 'Intermediate'
    },
    {
      id: 3,
      category: 'Technology',
      icon: '🖥️',
      title: 'Computer Science',
      description: 'Explore computing fundamentals, programming concepts and modern technology.',
      duration: '6 Months',
      level: 'Beginner'
    },
    {
      id: 4,
      category: 'Languages',
      icon: '🌍',
      title: 'English Language',
      description: 'Improve your grammar, vocabulary, communication and writing skills.',
      duration: '3 Months',
      level: 'All Levels'
    }
  ]

  return (
    <section className="courses" id="courses">
      <div className="section-heading">
        <p>OUR PROGRAMS</p>
        <h2>Explore Our Courses</h2>
        <span>
          Discover learning opportunities designed to help you achieve your goals.
        </span>
      </div>

      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            category={course.category}
            icon={course.icon}
            title={course.title}
            description={course.description}
            duration={course.duration}
            level={course.level}
          />
        ))}
      </div>
    </section>
  )
}

export default Courses
