
const experiences = [
  {
    position: "DCDP – Pastry Kitchen",
    company: "Cafe Wayfarer Limited",
    location: "Limestone House, DIFC, United Arab Emirates",
    period: "15 October 2025 – 06 April 2026",
    responsibilities: [
      "Supervise and support daily pastry kitchen operations.",
      "Prepare and present a variety of pastries, cakes, and desserts.",
      "Ensure food quality, consistency, and proper presentation.",
      "Guide junior team members and maintain food safety and hygiene standards.",
    ],
  },
  {
    position: "Commi 1 – Pastry Kitchen",
    company: "Cafe Wayfarer Limited",
    location: "Limestone House, DIFC, United Arab Emirates",
    period: "15 October 2024 – 15 October 2025",
    responsibilities: [
      "Prepared and presented a variety of pastries and desserts.",
      "Managed daily pastry kitchen operations and food preparation.",
      "Maintained food quality, hygiene, and kitchen cleanliness.",
      "Assisted in developing new pastry items and maintaining standards.",
    ],
  },

  {
    position: "Commi 2 – Pastry Kitchen",
    company: "Dusit Thani Hotel Dubai",
    location:
      "133 Sheikh Zayed Road, P O Box 23335, Dubai, United Arab Emirates",
    period: "11 October 2022 – 25 November 2023",
    responsibilities: [
      "Prepared cakes, desserts, pastries, and bakery items.",
      "Assisted senior chefs with daily kitchen operations.",
      "Maintained proper food storage and hygiene standards.",
      "Ensured quality and consistency in food preparation.",
    ],
  },

  {
    position: "Commi 2 – Pastry Kitchen",
    company: "Garth Restaurant & Cafe",
    location:
      "Mall of Emirates – Ground Floor, Kempinski Hotel, Al Barasha 1, Dubai, United Arab Emirates",
    period: "21 December 2021 – 10 October 2022",
    responsibilities: [
      "Prepared and decorated different types of desserts and pastries.",
      "Assisted with daily pastry production and preparation.",
      "Maintained cleanliness and organization in the kitchen.",
      "Followed food safety and hygiene standards.",
    ],
  },

  {
    position: "Commi 3 – Pastry Kitchen",
    company: "Sheraton Kosgoda Turtle Beach Resort",
    location:
      "Okanda Road, Hiddaruwa, Nappe, 80570, Kosgoda, Sri Lanka",
    period: "01 April 2021 – 26 November 2021",
    responsibilities: [
      "Assisted in preparing pastries, cakes, and desserts.",
      "Supported senior chefs in daily pastry operations.",
      "Prepared ingredients and maintained kitchen equipment.",
      "Followed kitchen safety and hygiene procedures.",
    ],
  },

  {
    position: "Commi Training – Pastry Kitchen",
    company: "Marriott Weligama Resort & Spa",
    location:
      "700 Road, Pelna, Matara Road, 81700, Weligama, Sri Lanka",
    period: "30 December 2019 – 30 June 2020",
    responsibilities: [
      "Learned basic pastry and bakery preparation techniques.",
      "Assisted chefs in preparing desserts and bakery items.",
      "Practiced food presentation and decoration techniques.",
      "Maintained cleanliness and followed kitchen instructions.",
    ],
  },

  {
    position: "Commi 3 – Pastry Kitchen",
    company: "Excel World Hotel & Restaurant (PVT) LTD",
    location:
      "338, T. B. Jaya Mawatha, Colombo 10, Sri Lanka",
    period: "10 January 2019 – 02 August 2019",
    responsibilities: [
      "Assisted in preparing cakes, pastries, and desserts.",
      "Supported daily pastry kitchen activities.",
      "Prepared ingredients and organized kitchen supplies.",
      "Maintained food quality and cleanliness standards.",
    ],
  },
];

function Experience() {
  return (
    <section className="modern-experience section" id="experience">

      {/* SECTION HEADING */}
      <div className="section-heading experience-heading">
        <p className="subtitle">MY PROFESSIONAL JOURNEY</p>

        <h2>Work Experience</h2>

        <p>
          A journey of passion, dedication and continuous growth
          through professional pastry kitchens and international
          hospitality environments.
        </p>
      </div>

      {/* EXPERIENCE TIMELINE */}
      <div className="modern-experience-list">

        {experiences.map((job, index) => (
          <article className="modern-experience-card" key={job.company}>

            {/* TIMELINE NUMBER */}
            <div className="experience-timeline">
              <span className="timeline-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="timeline-line"></span>
            </div>

            {/* EXPERIENCE DETAILS */}
            <div className="experience-card-content">

              <div className="experience-top">
                <div>
                  <span className="experience-period">
                    {job.period}
                  </span>

                  <h3>{job.company}</h3>

                  <h4>{job.position}</h4>
                </div>

                <span className="experience-icon">✦</span>
              </div>

              {/* LOCATION */}
              <div className="experience-location">
                <span className="location-icon">⌖</span>
                <p>{job.location}</p>
              </div>

              <div className="experience-divider"></div>

              {/* RESPONSIBILITIES */}
              <h5 className="responsibilities-heading">
                KEY RESPONSIBILITIES
              </h5>

              <ul className="modern-responsibilities">
                {job.responsibilities.map((item, i) => (
                  <li key={i}>
                    <span className="responsibility-check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

            </div>
          </article>
        ))}

      </div>

      {/* END NOTE */}
      <div className="experience-end">
        <span>✦</span>
        <p>Passion for pastry. Dedication to excellence.</p>
      </div>

    </section>
  );
}

export default Experience;
