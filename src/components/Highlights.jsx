
import HighlightCard from './HighlightCard'

function Highlights() {
  const highlights = [
    {
      id: 1,
      icon: '👨‍🏫',
      title: 'Expert Teachers',
      description: 'Learn from experienced teachers dedicated to helping students achieve their academic goals.'
    },
    {
      id: 2,
      icon: '📚',
      title: 'Quality Education',
      description: 'Build strong foundations through structured courses and effective learning methods.'
    },
    {
      id: 3,
      icon: '🏆',
      title: 'Student Success',
      description: 'Develop knowledge, confidence and skills to prepare for a successful future.'
    }
  ]

  return (
    <section className="highlights" id="highlights">
      <div className="section-heading">
        <p>WHY CHOOSE US</p>
        <h2>Education That Makes a Difference</h2>
      </div>

      <div className="highlights-grid">
        {highlights.map((item) => (
          <HighlightCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Highlights
