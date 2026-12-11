import { projects } from '../data.js';

export default function FeaturedWork({ onOpen }) {
  return (
    <section className="work" id="work">
      <div className="inner">
        <div className="work-head">
          <div className="section-title">
            <span className="eyebrow">SELECTED WORK</span>
            <h2>대표 작업물</h2><p>이미지를 클릭하면 전체 시안을 볼 수 있어요.</p>
          </div>
          <a className="work-more" href="#project">전체 작업물 보기 →</a>
        </div>
        <div className="work-list">
          {projects.filter(project => project.featured).map(project => (
            <article className="work-card" key={project.id}>
              <button type="button" className="work-img" data-full={project.full}
                aria-label={`${project.title} 원본 시안 보기`} aria-haspopup="dialog" onClick={() => onOpen(project)}>
                <img src={project.thumbnail} alt={`${project.title} 확인용 이미지`} />
              </button>
              <div className="work-info">
                <span className="work-category">{project.workCategory}</span>
                <h3>{project.title}</h3><p>{project.description}</p>
                <button type="button" className="work-link" data-full={project.full} aria-haspopup="dialog"
                  onClick={() => onOpen(project)}>원본 시안 보기 →</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
