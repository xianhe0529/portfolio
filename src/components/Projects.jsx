import { useState } from 'react';
import { categories, projects } from '../data.js';
import ProjectCard from './ProjectCard.jsx';

export default function Projects({ onOpen }) {
  const [category, setCategory] = useState('all');
  const visibleProjects = projects.filter(project => category === 'all' || project.category === category);

  return (
    <section className="project" id="project">
      <div className="inner">
        <div className="project-head">
          <div className="section-title"><span className="eyebrow">ALL WORK</span><h2>전체 작업물</h2></div>
          <div className="filter">
            {categories.map(item => (
              <button key={item.value} type="button" data-category={item.value}
                className={category === item.value ? 'active' : ''} aria-pressed={category === item.value}
                onClick={() => setCategory(item.value)}>{item.label}</button>
            ))}
          </div>
        </div>
        <div className="project-list">
          {visibleProjects.map(project => <ProjectCard key={project.id} project={project} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  );
}
