import React from 'react';
import { useNavigate } from 'react-router-dom';
import { students } from '../data/students';
import Footer from '../components/Footer';
import StudentCard from '../components/StudentCard';

const StudentList = () => {
  const navigate = useNavigate();

  const handleStudentClick = (student) => {
    navigate(`/student/${student.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-dark-bg">
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col">
        
        <main className="flex-1 py-8">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 glow-green-sm">
                Student Directory
              </h1>
              <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
                Browse through all registered students in the system
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-primary-green to-light-green mx-auto mt-4 rounded-full"></div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <StatCard number={students.length} label="Total Students" />
              <StatCard number={students.filter(s => s.status === 'Active').length} label="Active Students" />
              <StatCard number={students.filter(s => s.status === 'Graduated').length} label="Graduated" />
              <StatCard number="4.0" label="Average GPA" />
            </div>

            {/* Search and Filter Bar */}
            <div className="bg-card-bg/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input 
                    type="text"
                    placeholder="Search students by name, course, or email..."
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-green transition-colors"
                  />
                </div>
                <select className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-primary-green transition-colors">
                  <option value="">All Courses</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Business Administration">Business Administration</option>
                  <option value="Psychology">Psychology</option>
                </select>
              </div>
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-1 gap-6">
              {students.map(student => (
                <StudentCard 
                  key={student.id} 
                  student={student} 
                  onClick={handleStudentClick}
                />
              ))}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

const StatCard = ({ number, label }) => (
  <div className="bg-card-bg/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 text-center hover:border-primary-green/50 transition-colors">
    <div className="text-3xl font-bold text-primary-green glow-green-sm">{number}</div>
    <div className="text-gray-400 text-sm mt-2">{label}</div>
  </div>
);

export default StudentList;