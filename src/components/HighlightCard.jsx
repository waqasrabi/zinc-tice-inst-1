
function HighlightCard({ icon, title, description }) {
    return (
      <div className="highlight-card">
        <div className="highlight-icon">{icon}</div>
  
        <h3>{title}</h3>
  
        <p>{description}</p>
      </div>
    )
  }
  
  export default HighlightCard
  