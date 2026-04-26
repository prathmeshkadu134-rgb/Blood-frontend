import React from 'react';
import './ImpactStories.css';

const ImpactStories = () => {
  const stories = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/3845129/pexels-photo-3845129.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Funded fully in 2 days',
      title: 'A New Heart for Liam',
      description: 'Thanks to the premium donor network, baby Liam received his successful transplant and is recovering beautifully safely at home.'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/7088530/pexels-photo-7088530.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'O- Blood Matched in 12 mins',
      title: 'Emergency Trauma Care',
      description: 'Following a critical incident, our platform instantly dispatched three verified O- donors, supplying the critical reserves needed.'
    }
  ];

  return (
    <section className="impact-section">
      <div className="impact-container">
        <div className="impact-header">
          <h2 className="impact-title">Real Impact. Real Lives.</h2>
          <p className="impact-subtitle">Every success story is a testament to the speed and solidarity of our community.</p>
        </div>

        <div className="impact-grid">
          {stories.map(story => (
            <div key={story.id} className="impact-card">
              <div className="impact-image-box">
                <img src={story.image} alt={story.title} className="impact-image" />
                <div className="impact-tag">{story.tag}</div>
              </div>
              <div className="impact-content">
                <h3 className="impact-card-title">{story.title}</h3>
                <p className="impact-card-desc">{story.description}</p>
                <button className="read-more-btn">Read Full Story <span>→</span></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStories;
