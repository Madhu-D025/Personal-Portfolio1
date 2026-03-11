import { useState } from 'react';

/**
 * Simple hook to handle contact form state and mock submission
 */
export function useContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });

    try {
      // Simulate API call for presentation purposes
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStatus({ submitting: false, success: true, error: null });
      setFormData({ name: '', email: '', message: '' }); // reset form
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setStatus(prev => ({ ...prev, success: false }));
      }, 5000);
    } catch (error) {
      setStatus({ submitting: false, success: false, error: 'Something went wrong. Please try again.' });
    }
  };

  return { formData, status, handleChange, handleSubmit };
}
