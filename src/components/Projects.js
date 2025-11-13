import React from 'react';

function Projects() {
  const projects = [
    { title: 'Project 1', description: 'A web application built with React.' },
    { title: 'Project 2', description: 'A backend API using Node.js.' },
    { title: 'Project 3', description: 'A mobile app developed with React Native.' },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {projects.map((project, index) => (
          <div key={index} className="project">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
