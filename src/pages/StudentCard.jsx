import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { students } from '../data/students';
import Footer from '../components/Footer';

const StudentCardPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find(s => s.id === parseInt(id));

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white">Student not found</h1>
          <button 
            onClick={() => navigate('/students')}
            className="mt-4 px-6 py-2 bg-primary-green text-white rounded-lg hover:bg-dark-green transition-colors"
          >
            Back to Students
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg">
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col">
        
        <main className="flex-1 flex items-center justify-center py-8">
          <div className="w-full max-w-4xl">
            {/* Back Button */}
            <button 
              onClick={() => navigate('/students')}
              className="mb-6 flex items-center space-x-2 text-primary-green hover:text-light-green transition-colors"
            >
              <span>Back to Students</span>
            </button>

            {/* Student Card */}
            <div className="bg-card-bg/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-800 shadow-2xl shadow-primary-green/10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Image & Basic Info */}
                <div className="lg:col-span-1">
                  <div className="text-center">
                    <div className="relative inline-block">
                      <img 
                        src={student.image} 
                        alt={student.name}
                        className="w-48 h-48 rounded-2xl object-cover border-4 border-gray-800 mx-auto"
                      />
                    </div>
                    
                    <h2 className="text-2xl font-bold text-white mt-6 glow-green-sm">
                      {student.name}
                    </h2>
                    <p className="text-primary-green text-lg">{student.course}</p>
                    
                    <div className="mt-4">
                    </div>
                  </div>
                </div>

                {/* Right Column - Detailed Info */}
                <div className="lg:col-span-2">
                  <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800">
                    <h3 className="text-xl font-semibold text-white mb-6 border-b border-gray-800 pb-3">
                      Student Information
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <InfoItem label="Email" value={student.email} icon="✉️" />
                        <InfoItem label="Phone" value={student.phone} icon="📱" />
                        <InfoItem label="Semester" value={student.semester} icon="🎓" />
                      </div>
                      <div className="space-y-4">
                        <InfoItem label="GPA" value={student.gpa} icon="⭐" />
                        <InfoItem label="Join Date" value={student.joinDate} icon="📅" />
                        <InfoItem label="Student ID" value={`STU-${student.id.toString().padStart(4, '0')}`} icon="🆔" />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-4 mt-8 pt-6 border-t border-gray-800">
                      <button className="flex-1 bg-primary-green text-white py-3 rounded-xl font-semibold hover:bg-dark-green transition-colors transform hover:scale-105">
                        Edit Profile
                      </button>
                      <button className="flex-1 bg-gray-800 text-white py-3 rounded-xl font-semibold hover:bg-gray-700 transition-colors border border-gray-700">
                        View Academic Record
                      </button>
                    </div>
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

// Helper component for info items
const InfoItem = ({ label, value, icon }) => (
  <div className="flex items-center space-x-3">
    <span className="text-xl">{icon}</span>
    <div>
      <div className="text-gray-400 text-sm">{label}</div>
      <div className="text-white font-medium">{value}</div>
    </div>
  </div>
);

export default StudentCardPage;