import React from 'react';
import { educationItems } from '../../constants/educationItems';

export const Education = () => (
    <section id="education" className="education">
        <h2>Education</h2>
        <div>
            {educationItems.map(({ title, institution, logo, startDate, endDate }) => (
                <div key={title} className="education-card">
                    <img src={logo} alt={institution} className="education-logo" />
                    <div className="education-info">
                        <div className="education-title">{title}</div>
                        <div className="education-institution">{institution}</div>
                        <div className="education-dates">
                            {startDate} – {endDate}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>
);
