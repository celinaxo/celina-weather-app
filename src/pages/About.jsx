function About() {
  const features = [
    {
      title: 'Live Conditions',
      items: 'Real-time temperature, humidity, and weather condition for your selected city.',
    },
    {
      title: 'City Search',
      items: 'Switch between cities instantly using the dropdown at the top of the dashboard.',
    },
    {
      title: 'Unit Toggle',
      items: 'Flip between Celsius and Fahrenheit with a single click.',
    },
    {
      title: 'Clean Dashboard',
      items: 'A single, distraction-free view built for checking the weather at a glance.',
    },
  ];

  const techStack = [
    {
      title: 'Frontend',
      description: 'Built with React and Vite for a fast, component-driven interface.',
    },
    {
      title: 'Styling',
      description: 'A custom dark "instrument panel" theme, styled with hand-written CSS.',
    },
    {
      title: 'Data',
      description: 'Weather data is fetched live and rendered directly into the dashboard.',
    },
  ];

  return (
    <div className="about-page">
      {/* About the app */}
      <section className="about-card">
        <h2 className="about-heading">About This App</h2>
        <p className="about-description">
          This Weather Dashboard is a lightweight React app for checking current
          conditions without digging through a cluttered forecast page. Pick a
          city from the dropdown, and the dashboard pulls up its temperature,
          humidity, and general conditions in one clean view. Prefer Fahrenheit
          over Celsius? Toggle the unit and every reading updates instantly. It's
          built to be fast, simple, and easy to glance at on your way out the
          door.
        </p>
      </section>

      {/* Features */}
      <section className="about-card">
        <h2 className="about-heading">Features</h2>
        <div className="skills-grid">
          {features.map((feature) => (
            <div className="skill-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="about-card">
        <h2 className="about-heading">Built With</h2>
        <div className="projects-list">
          {techStack.map((tech) => (
            <div className="project-card" key={tech.title}>
              <h3>{tech.title}</h3>
              <p>{tech.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;