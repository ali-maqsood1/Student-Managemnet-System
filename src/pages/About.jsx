import React from 'react';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg">
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col">
        
        <main className="flex-1 flex items-center justify-center py-8">
          <div className="w-full max-w-4xl">
            <div className="bg-card-bg/50 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-gray-800 shadow-2xl shadow-primary-green/10">
              <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 glow-green-sm">
                About StudentManager
              </h1>
              
              <div className="space-y-6 text-gray-300">
                <p className="text-lg leading-relaxed">
                  Welcome to <span className="text-primary-green font-semibold">StudentManager</span>, 
                  a comprehensive student management system designed to streamline academic operations 
                  and enhance the educational experience.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Our platform provides educators and administrators with powerful tools to manage 
                  student records, track academic progress, and maintain organized institutional data.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                    <h3 className="text-primary-green text-xl font-semibold mb-3">🎯 Our Mission</h3>
                    <p className="text-gray-300">
                      To simplify student management through innovative technology and user-friendly interfaces.
                    </p>
                  </div>
                  
                  <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                    <h3 className="text-primary-green text-xl font-semibold mb-3">⚡ Features</h3>
                    <p className="text-gray-300">
                      Easy student tracking, academic records management, and real-time data access.
                    </p>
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

export default About;