import React from 'react';
import { Timeline as AntTimeline } from 'antd';
import { workItems } from '../../constants/workItems';
import './Timeline.css'; // make sure your custom styles are imported

const TimelineItem = ({ item }) => {
    const { startDate, endDate, logo, company, role, description } = item;

    return (
        <div className="timeline-item-wrapper">
            <div><p><b>{startDate} — {endDate}</b></p></div>
            <div className="timeline-content">
                <div className="timeline-header">
                    <img src={logo} alt={company} className="company-logo" />
                    <div>
                        <h3 className="timeline-role">{role}</h3>
                        <div className="company"><p>{company}</p></div>
                    </div>
                </div>
                <p className="timeline-description">{description}</p>
            </div>
        </div>
    );
};

export const Timeline = () => {

    const items = workItems
        .sort((a, b) => a.startDate - b.startDate)
        .map(item => ({
            children: <TimelineItem item={item} />,
            color: '#6366f1',
            dot: <span className="timeline-dot" />,
        }));


    return (
        <section id="career" className="projects">
            <h2>Career</h2>
            <div className="timeline-wrapper">
                <AntTimeline
                    mode="alternate"
                    items={items}
                    pending
                    reverse
                />
            </div>
        </section>
    );
};
