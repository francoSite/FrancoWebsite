import React, { useState } from 'react';
import emailjs from 'emailjs-com';

/*
 * SETUP INSTRUCTIONS FOR AUTOMATIC EMAIL SENDING:
 * 
 * 1. EmailJS Setup (Recommended - Free tier available):
 *    - Go to https://emailjs.com and create a free account
 *    - Add an email service (Gmail, Outlook, etc.)
 *    - Create an email template with these variables:
 *      {{from_name}}, {{from_email}}, {{phone}}, {{subject}}, {{message}}, {{product_interest}}, {{to_email}}
 *    - Get your Service ID, Template ID, and Public Key from EmailJS dashboard
 *    - Replace the constants below with your actual values
 * 
 * 2. The form will automatically fallback to mailto if EmailJS fails
 */

// EmailJS configuration - Replace with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = 'service_g3zmpgb'; // Replace with your service ID
const EMAILJS_TEMPLATE_ID = 'template_v20obkf'; // Replace with your template ID  
const EMAILJS_PUBLIC_KEY = 'z9SNbKot7fVPcfHtV'; // Replace with your public key

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    productInterest: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          product_interest: formData.productInterest,
          to_email: 'loginemailforme@gmail.com', // Your email
        },
        EMAILJS_PUBLIC_KEY
      ).then(
  function (response) {
    console.log('SUCCESS!', response.status, response.text);
  },
  function (err) {
    console.log('FAILED...', err);
  },
);
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          productInterest: ''
        });
        setSubmitStatus('idle');
      }, 3000);
      
    } catch (error) {
      console.log('EmailJS failed, using mailto fallback...');
      
      // Method 2: Final fallback to mailto
      const subject = encodeURIComponent(formData.subject || 'Contact Form Submission');
      const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Product Interest: ${formData.productInterest}

Message:
${formData.message}
      `);
      
      const mailtoLink = `mailto:contactus@franco.co.in?subject=${subject}&body=${body}`;
      window.location.href = mailtoLink;
      
      setSubmitStatus('success');
    } finally {
      setIsSubmitting(false);
    }
  };  const handleWhatsAppContact = () => {
    const phoneNumber = '919354203707'; 
    const message = encodeURIComponent(`Hi! I'm interested in Franco products. ${formData.name ? `My name is ${formData.name}.` : ''} ${formData.productInterest ? `I'm particularly interested in ${formData.productInterest}.` : ''}`);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="contact-us">
      {/* Header Section */}
      <section className="contact-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="hero-subtitle">
            Get in touch with our experts for all your construction needs
          </p>
          <div className="contact-stats">
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Expert</span>
              <span className="stat-label">Guidance</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Quick</span>
              <span className="stat-label">Response</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-content">
            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              <p className="form-description">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {submitStatus === 'success' && (
                <div className="alert alert-success">
                  <strong>Thank you!</strong> Your message has been sent successfully. We'll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="alert alert-error">
                  <strong>Oops!</strong> There was an error sending your message. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="productInterest">Product Interest</label>
                    <select
                      id="productInterest"
                      name="productInterest"
                      value={formData.productInterest}
                      onChange={handleInputChange}
                    >
                      <option value="">Select a product category</option>
                      <option value="Tile Adhesive">Tile Adhesive</option>
                      <option value="Joint Fillers">Joint Fillers</option>
                      <option value="Wall Putty">Wall Putty</option>
                      <option value="Waterproofing">Waterproofing</option>
                      <option value="Construction Chemicals">Construction Chemicals</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter the subject of your inquiry"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    placeholder="Tell us about your project or inquiry..."
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                  
                  <button 
                    type="button" 
                    className="btn btn-whatsapp"
                    onClick={handleWhatsAppContact}
                  >
                    <span className="whatsapp-icon">📱</span>
                    Contact via WhatsApp
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Information */}
            <div className="contact-info-section">
              <h2>Get in Touch</h2>
              <p>
                We're here to help you with all your construction and building material needs.
              </p>

              <div className="contact-info-grid">
                <div className="contact-info-item">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <h4>Our Address</h4>
                    <p>49/92 site 4 sahibabad industrial area<br />Ghaziabad, Uttar Pradesh - 201010</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">📞</div>
                  <div className="contact-details">
                    <h4>Phone Number</h4>
                    <p>+91 93542 03707</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon">✉️</div>
                  <div className="contact-details">
                    <h4>Email Address</h4>
                    <p>contactus@franco.co.in</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <section className="section faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How quickly do you respond to inquiries?</h4>
              <p>We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly.</p>
            </div>
            <div className="faq-item">
              <h4>Do you provide technical support?</h4>
              <p>Yes, our team of experts provides comprehensive technical support for product selection and application guidance.</p>
            </div>
            <div className="faq-item">
              <h4>Can I get product samples?</h4>
              <p>Absolutely! We provide product samples for testing and evaluation. Contact us with your specific requirements.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer bulk pricing?</h4>
              <p>Yes, we offer competitive bulk pricing for large projects. Please contact us with your quantity requirements for a custom quote.</p>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default ContactUs;
