import { PERSONAL_DATA } from '../../data/personal';
import SectionTitle from '../../components/ui/SectionTitle';
import AnimatedSection from '../../components/ui/AnimatedSection';
import './About.css';
// import profileImg from "../public/images/profile.jpeg";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-inner">
        <AnimatedSection>
          <SectionTitle
            title="About Me"
            subtitle="01 / Profile"
          />
        </AnimatedSection>

        <div className="about__content">
          <AnimatedSection className="about__text-col" delay={0.1}>
            <div className="about__bio">
              {PERSONAL_DATA.aboutBio.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection className="about__visual-col" delay={0.2} animation="reveal-scale">
            <div className="about__image-wrapper">

              <div className="about__image">
                <img
                  src="/images/profile2.jpeg"
                  alt="Madhu D"
                  className="about__profile-img"
                />
              </div>

              <div className="about__image-backdrop"></div>

            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
