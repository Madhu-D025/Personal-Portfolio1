import { PERSONAL_DATA } from '../../data/personal';
import SectionTitle from '../../components/ui/SectionTitle';
import AnimatedSection from '../../components/ui/AnimatedSection';
import ContactForm from './ContactForm';
import SocialLinks from './SocialLinks';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-inner">
        <AnimatedSection>
          <SectionTitle
            title="Get In Touch"
            subtitle="06 / Contact"
          />
        </AnimatedSection>

        <div className="contact__content">
          <AnimatedSection className="contact__info-col" delay={0.1}>
            <h3 className="contact__greeting">Let's build something beautiful together.</h3>
            <p className="contact__desc">
              Whether you have a question, a project in mind, or just want to say hi, I'll try my best to get back to you! My inbox is always open.
            </p>

            <a href={`mailto:${PERSONAL_DATA.email}`} className="contact__email">
              {PERSONAL_DATA.email}
            </a>
            <a href={`tel:${PERSONAL_DATA.phone}`} className="contact__phone">
              {PERSONAL_DATA.phone}
            </a>

            <div className="contact__socials-wrap">
              <span className="contact__socials-label">Follow Me</span>
              <SocialLinks socials={PERSONAL_DATA.socials} />
            </div>
          </AnimatedSection>

          <AnimatedSection className="contact__form-col" delay={0.2}>
            <ContactForm />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
