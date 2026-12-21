
import FeatureCard from './FeatureCard.jsx'

function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: '👨‍🏫',
      title: 'Experienced Faculty',
      description: 'Learn from knowledgeable teachers who provide guidance and support throughout your academic journey.'
    },
    {
      id: 2,
      icon: '📖',
      title: 'Structured Learning',
      description: 'Follow well-organised learning programs designed to build understanding and academic confidence.'
    },
    {
      id: 3,
      icon: '🎯',
      title: 'Personal Attention',
      description: 'Receive individual guidance and encouragement to help you overcome learning challenges.'
    },
    {
      id: 4,
      icon: '🏆',
      title: 'Focus on Success',
      description: 'Develop the knowledge, discipline and skills needed to achieve your educational goals.'
    }
  ]

  return (
    <section className="why-choose-us">
      <div className="section-heading">
        <p>THE Zinc-Tice ADVANTAGE</p>
        <h2>Why Students Choose Us</h2>
        <span>
          More than education — a supportive environment for growth and achievement.
        </span>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs
