export default function ProjectCard({ project, onOpen }) {
    return (
        <article
            className="project-card"
            data-category={project.category}>

            <button
                type="button"
                className="project-img"
                data-full={project.full}
                aria-label={`${project.title} 원본 시안 보기`}
                aria-haspopup="dialog"
                onClick={() => onOpen(project)}>

                <img src={project.thumbnail} alt="" />

            </button>

            <div className="project-info">

                <h3>{project.title}</h3>

                <div className="project-bottom">

                    <div className="tags">
                        {project.tags.map(tag => (
                            <span key={tag}>{tag}</span>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="detail-btn"
                        data-full={project.full}
                        aria-haspopup="dialog"
                        onClick={() => onOpen(project)}>
                        상세보기 →
                    </button>

                </div>
            </div>

        </article>
    );
}