import React from 'react';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg">
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <main className="flex-1 flex items-center justify-center py-8">
          <div className="w-full max-w-4xl">
            <div className="bg-card-bg/50 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-gray-800 shadow-2xl shadow-primary-green/10">
              <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 glow-green-sm">
                Contact Us
              </h1>
              
              <div className="space-y-6 text-gray-300">
                <p className="text-lg leading-relaxed text-center">
                  Get in touch with us for any inquiries or support.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  <div className="space-y-4">
                    <ContactInfo 
                      icon="📧" 
                      title="Email" 
                      info="support@studentmanager.com" 
                    />
                    <ContactInfo 
                      icon="📞" 
                      title="Phone" 
                      info="+1 (555) 123-4567" 
                    />
                    <ContactInfo 
                      icon="🏢" 
                      title="Address" 
                      info="123 Education Street, Learning City" 
                    />
                  </div>
                  
                  <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                    <h3 className="text-primary-green text-xl font-semibold mb-4">Send us a Message</h3>
                    <form className="space-y-4">
                      <input 
                        type="text" 
                        placeholder="Your Name"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-green transition-colors"
                      />
                      <input 
                        type="email" 
                        placeholder="Your Email"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-green transition-colors"
                      />
                      <textarea 
                        placeholder="Your Message"
                        rows="4"
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-green transition-colors"
                      ></textarea>
                      <button 
                        type="submit"
                        className="w-full bg-primary-green text-white py-3 rounded-xl font-semibold hover:bg-dark-green transition-colors transform hover:scale-105"
                      >
                        Send Message
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

const ContactInfo = ({ icon, title, info }) => (
  <div className="flex items-center space-x-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
    <span className="text-2xl">{icon}</span>
    <div>
      <h4 className="text-primary-green font-semibold">{title}</h4>
      <p className="text-gray-300">{info}</p>
    </div>
  </div>
);

export default Contact;