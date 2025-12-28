import { motion } from "framer-motion";

function AboutPage() {
  return (
    <motion.section
      className="about"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* TOP SECTION */}
      <div className="about-container">
        <div className="about-text">
          <h2>About FineDine</h2>

          <p>
            <strong>FineDine</strong> is a premium fine-dining destination created
            for those who appreciate exceptional cuisine, refined ambience, and
            world-class hospitality.
          </p>

          <p>
            Our chefs blend traditional flavors with modern culinary techniques,
            using the finest ingredients to deliver unforgettable dining
            experiences.
          </p>

          <p>
            Whether you’re celebrating a special occasion or enjoying a quiet
            evening, FineDine offers an elegant atmosphere where every moment
            feels special.
          </p>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
            alt="Fine dining restaurant"
          />
        </div>
      </div>

      {/* OUR STORY */}
      <div className="about-story">
        <h3>Our Story</h3>
        <p>
          Founded with a passion for excellence, FineDine began as a vision to
          redefine luxury dining. Every dish tells a story — inspired by global
          cuisines and perfected with modern artistry.
        </p>
      </div>

      {/* STATS */}
      <div className="about-stats">
        <div>
          <h4>10+</h4>
          <span>Years of Excellence</span>
        </div>
        <div>
          <h4>50+</h4>
          <span>Signature Dishes</span>
        </div>
        <div>
          <h4>5★</h4>
          <span>Guest Ratings</span>
        </div>
      </div>

       <hr className="about-divider" />

      {/* IMAGE GALLERY */}
     <div className="about-gallery">
  <img
    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    alt=""
  />
  <img
    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
    alt=""
  />
  <img
    src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
    alt=""
  />
</div>


    </motion.section>
  );
}

export default AboutPage;
