const skills = [
  "Pastry & Bakery Production",
  "Cake Decoration",
  "Chocolate Work",
  "Dessert Preparation",
  "Bread & Dough Preparation",
  "Food Presentation",
  "Kitchen Hygiene",
  "Food Safety",
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <p className="subtitle">WHAT I DO</p>
        <h2>My Professional Skills</h2>
        <p>
          Combining creativity, technique and quality
          in every creation.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span>✦</span>
            <h3>{skill}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;