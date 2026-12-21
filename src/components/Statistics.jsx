
function Statistics() {
    const statistics = [
      {
        id: 1,
        number: '1,200+',
        label: 'Students Enrolled'
      },
      {
        id: 2,
        number: '25+',
        label: 'Expert Teachers'
      },
      {
        id: 3,
        number: '15+',
        label: 'Courses Offered'
      },
      {
        id: 4,
        number: '10+',
        label: 'Years of Experience'
      }
    ]
  
    return (
      <section className="statistics">
        <div className="statistics-grid">
          {statistics.map((stat) => (
            <div className="stat-card" key={stat.id}>
              <h2>{stat.number}</h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    )
  }
  
  export default Statistics
  