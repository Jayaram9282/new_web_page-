import React from 'react';

const Quotes = () => {
    const quotes = [
        "Love is composed of a single soul inhabiting two bodies. - Aristotle",
        "You know you're in love when you can't fall asleep because reality is finally better than your dreams. - Dr. Seuss",
        "In all the world, there is no heart for me like yours. - Maya Angelou",
        "I have waited for this opportunity for more than half a century, to repeat to you once again my vow of eternal fidelity and everlasting love. - Gabriel Garcia Marquez",
        "The best thing to hold onto in life is each other. - Audrey Hepburn"
    ];

    return (
        <div className="quotes-section">
            <h2>Romantic Quotes</h2>
            <ul>
                {quotes.map((quote, index) => (
                    <li key={index} className="quote-item">
                        "{quote}"
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Quotes;