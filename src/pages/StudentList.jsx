import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { students as initialStudents } from '../data/students';
import Footer from '../components/Footer';
import StudentCard from '../components/StudentCard';

const StudentList = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [courseFilter, setCourseFilter] = useState('');

  const handleStudentClick = (student) => {
    navigate(`/student/${student.id}`);
  };

  const handleDeleteStudent = (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(student => student.id !== studentId));
    }
  };

  // Filter students based on search and filters
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.course.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCourse = courseFilter === '' || student.course === courseFilter;
    
    return matchesSearch && matchesCourse;
  });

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

            {/* Search and Filter Bar */}
            <div className="bg-card-bg/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input 
                    type="text"
                    placeholder="Search students by name, course, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-green transition-colors"
                  />
                </div>
                <select 
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                  className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-primary-green transition-colors"
                >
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
              {filteredStudents.length > 0 ? (
                filteredStudents.map(student => (
                  <StudentCard 
                    key={student.id} 
                    student={student} 
                    onClick={handleStudentClick}
                    onDelete={handleDeleteStudent}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-xl">No students found matching your criteria.</div>
                  <button 
                    onClick={() => {
                      setSearchTerm('');
                      setCourseFilter('');
                    }}
                    className="mt-4 px-6 py-2 bg-primary-green text-white rounded-xl hover:bg-dark-green transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

// Add the StatCard component
const StatCard = ({ number, label }) => (
  <div className="bg-card-bg/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 text-center hover:border-primary-green/50 transition-colors">
    <div className="text-3xl font-bold text-primary-green glow-green-sm">{number}</div>
    <div className="text-gray-400 text-sm mt-2">{label}</div>
  </div>
);

export default StudentList;