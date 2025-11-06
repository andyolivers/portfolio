import React from 'react';
import { Button } from 'antd';
import { projectItems } from '../../constants/projectItems';

export const Projects = () => (
    <section id="projects" className="projects">
        <h2>Latest Projects</h2>
        <div className="project-grid">
            {projectItems.map(({ title, img, desc, tag, github, link }) => (
                <article key={title} className="project-card">
                    <div>
                        <img src={img} alt={title} className="project-img" />
                        <h3>{title}</h3>
                        <div className="project-tag">{tag}</div>
                        <p>{desc}</p>
                    </div>
                    <div className="project-footer">
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-link"
                            aria-label="GitHub Repository"
                        >
                            <img
                                src="/assets/github.svg"
                                alt="GitHub"
                                className="github-icon"
                            />
                        </a>
                        <Button type="primary"
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View
                        </Button>
                    </div>
                </article>
            ))}
        </div>
    </section>
);
