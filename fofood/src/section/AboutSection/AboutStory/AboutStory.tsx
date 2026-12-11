import {  useState } from "react";
import poster from './../../../assets/about-story-poster.png'




export default function AboutStory() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="about-story">
      <div className="about-story__container container">
        <div className="about-story__content">
          <h2 className="about-story__title">One Meal at a Time</h2>
          <p className="about-story__descr">
            Through collaborative efforts with local residents, organizations, and key stakeholders, we have established a strong network of support. Over the years, we have implemented various initiatives such as community gardens, mobile markets, and educational programs focused on nutrition and culinary skills.
          </p>
          <p className="about-story__descr">
            By fostering community engagement and leveraging technology, we have amplified our impact and connected individuals to vital resources. Our history is rooted in the success stories of individuals and families who have gained improved access to nutritious food, leading to enhanced well-being and a stronger sense of community.
          </p>
        </div>

        <div className="about-story__media">
          <div className="about-story__video-wrapper">
            {!isPlaying ? (
              <>
                <img
                  src={poster}
                  alt="Cooking and preparing meals"
                  className="about-story__poster"
                />
                <button
                  type="button"
                  className="about-story__play-btn"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play video"
                >
                  <span className="about-story__play-icon"></span>
                </button>
              </>
            ) : (
              <iframe
                className="about-story__iframe"
                src="https://www.youtube.com/embed/3NvvOVrm1uY?si=bR4v6tamHE2Kh1pr"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}