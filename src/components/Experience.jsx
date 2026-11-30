const experiences = [
  {
    position: "Commi 1 – Pastry Kitchen",
    company: "Cafe Wayfarer Limited",
    location: "Limestone House, DIFC, UAE",
    period: "October 2024 – April 2026",
    description:
      "Prepared pastries and desserts, maintained kitchen hygiene and supported daily pastry kitchen operations.",
  },
  {
    position: "Pastry Chef",
    company: "Dusit Thani Hotel Dubai",
    location: "Dubai, UAE",
    period: "Add employment dates",
    description:
      "Assisted with pastry preparation, dessert production and maintaining professional kitchen standards.",
  },
];

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="section-heading">
        <p className="subtitle">MY JOURNEY</p>
        <h2>Work Experience</h2>
        <p>
          My professional journey in pastry and hospitality.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((job, index) => (
          <div className="experience-card" key={index}>
            <span className="experience-number">
              0{index + 1}
            </span>

            <div>
              <h3>{job.position}</h3>
              <h4>{job.company}</h4>
              <p className="location">{job.location}</p>
              <p className="period">{job.period}</p>
              <p>{job.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;