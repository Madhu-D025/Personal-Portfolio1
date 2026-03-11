import { useContactForm } from '../../hooks/useContactForm';
import Button from '../../components/ui/Button';

export default function ContactForm() {
  const { formData, status, handleChange, handleSubmit } = useContactForm();

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name" className="form-label">Name</label>
        <input 
          type="text" 
          id="name" 
          name="name" 
          className="form-input" 
          placeholder="Jane Doe"
          value={formData.name}
          onChange={handleChange}
          required 
          disabled={status.submitting}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="email" className="form-label">Email</label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          className="form-input" 
          placeholder="jane@example.com"
          value={formData.email}
          onChange={handleChange}
          required 
          disabled={status.submitting}
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="message" className="form-label">Message</label>
        <textarea 
          id="message" 
          name="message" 
          className="form-textarea" 
          placeholder="How can I help you?"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
          disabled={status.submitting}
        ></textarea>
      </div>

      {status.error && <p className="form-error">{status.error}</p>}
      {status.success && <p className="form-success">Message sent successfully!</p>}

      <Button 
        type="submit" 
        variant="primary" 
        disabled={status.submitting}
        className="form-submit-btn"
      >
        {status.submitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
