import React from 'react';

const Timeline = () => {
    const events = [
        { date: '2018-06-15', event: 'First Date at the Park' },
        { date: '2019-12-01', event: 'Our First Trip Together' },
        { date: '2020-08-20', event: 'Adopted Our First Pet' },
        { date: '2021-05-30', event: 'Engagement' },
        { date: '2022-11-10', event: 'Planned Our Dream Wedding' },
    ];

    return (
        <div className="timeline">
            <h2>Our Love Story</h2>
            <ul>
                {events.map((item, index) => (
                    <li key={index}>
                        <span className="date">{item.date}</span>
                        <span className="event">{item.event}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Timeline;