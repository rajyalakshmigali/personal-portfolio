import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [status, setStatus] = useState('IDLE'); // IDLE, SENDING, SUCCESS, ERROR

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('SENDING');

    const form = e.target;
    const data = new FormData(form);

    try {
      // 1. Go to https://formspree.io/ and create a free account.
      // 2. Create a new form and copy the "API Endpoint" URL.
      // Replace the URL below with your actual Formspree endpoint.
      // Example: https://formspree.io/f/xbjnyrqz
      const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkoqdqje'; 

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      setStatus('ERROR');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-subtitle"></p>
        
        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-heading">Contact Information</h3>
            <p className="contact-desc">
              I am currently open to new opportunities and projects. 
              Whether you have a question or just want to say hi, 
              I'll try my best to get back to you!
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:7893743157" className="info-link">+91 7893743157</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:rajyalakshmigali126@gmail.com" className="info-link">
                    rajyalakshmigali126@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Location</h4>
                  <span>India</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper card">
            {status === 'SUCCESS' ? (
              <div className="success-message">
                <CheckCircle size={48} className="icon-success" />
                <h3>Thank You!</h3>
                <p>Your message has been sent successfully. I'll get back to you soon.</p>
                <button className="btn btn-outline" onClick={() => setStatus('IDLE')}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" placeholder="Let's build something great..." required></textarea>
                </div>
                
                {status === 'ERROR' && (
                  <div className="error-alert">
                    <AlertCircle size={20} />
                    <span>Oops! Something went wrong. Please try again.</span>
                  </div>
                )}

                <button 
                  type="submit" 
                  className="btn btn-primary submit-btn"
                  disabled={status === 'SENDING'}
                >
                  {status === 'SENDING' ? 'Sending...' : (
                    <>Send Message <Send size={18} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
