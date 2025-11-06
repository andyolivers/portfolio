import React from 'react';
import { Button } from 'antd';
import { stackItems } from '../../constants/stackItems';

export const Banner = () => {

    const scrollToSection = (targetId) => {
        const target = document.getElementById(targetId);
        target && target.scrollIntoView({ behaviour: 'smooth' });
    }

    return (
        <section className="hero">
            <div className="hero-banner">
                <div className="hero-brand">
                    <div className="hero-logo">AO</div>
                    <div>
                        <div className="hero-name">André Oliveira</div>
                        <div className="hero-sub">Sr. Data Scientist • AI & Machine Learning</div>
                        <div className="social-icons">
                            <a href="https://www.linkedin.com/in/andyolivers/" target="_blank" rel="noopener noreferrer">
                                <img src="/assets/linkedin.svg" alt="LinkedIn" />
                            </a>
                            <a href="https://github.com/andyolivers" target="_blank" rel="noopener noreferrer">
                                <img src="/assets/github.svg" alt="GitHub" />
                            </a>
                            <a href="https://huggingface.co/andyolivers" target="_blank" rel="noopener noreferrer">
                                <img src="/assets/huggingface.svg" alt="Hugging Face" />
                            </a>
                        </div>
                    </div>
                </div>
                <div>
                    <h1>Built with Curiosity</h1>
                    <div className="hero-buttons">
                        <Button type="primary" onClick={() => scrollToSection('projects')}>Projects</Button>
                        <Button type="primary" onClick={() => scrollToSection('career')}>Career</Button>
                        <Button type="primary" onClick={() => scrollToSection('education')}>Education</Button>
                    </div>
                </div>
            </div>
            <div className="hero-grid">
                <div className="skills">
                    {stackItems?.map(({ name, path }, idx) => (
                        <img
                            key={`stack-item-${idx}`}
                            src={path}
                            alt={name}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};
