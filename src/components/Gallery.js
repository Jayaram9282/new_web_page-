import React from 'react';

const Gallery = () => {
    const images = [
        { src: 'path/to/image1.jpg', alt: 'A beautiful moment together' },
        { src: 'path/to/image2.jpg', alt: 'Our first trip' },
        { src: 'path/to/image3.jpg', alt: 'The proposal day' },
        { src: 'path/to/image4.jpg', alt: 'Celebrating love' },
        // Add more images as needed
    ];

    return (
        <section className="gallery">
            <h2>Our Journey</h2>
            <div className="gallery-grid">
                {images.map((image, index) => (
                    <div className="gallery-item" key={index}>
                        <img src={image.src} alt={image.alt} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;