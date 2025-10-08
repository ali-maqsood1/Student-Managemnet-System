import React from 'react';

const StudentCard = ({ student, onClick }) => {
  return (
    <div 
      className="bg-card-bg/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-800 hover:border-primary-green/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary-green/10 cursor-pointer group"
      onClick={() => onClick(student)}
    >
      <div className="flex items-center space-x-4">
        <div className="relative">
          <img 
            src={student.image} 
            alt={student.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-gray-700 group-hover:border-primary-green transition-colors duration-300"
          />
        </div>
        
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg group-hover:text-primary-green transition-colors duration-300">
            {student.name}
          </h3>
          <p className="text-gray-400 text-sm">{student.course}</p>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xs px-2 py-1 rounded-full bg-gray-800 text-gray-300">
              {student.semester} Semester
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-primary-green/20 text-primary-green">
              GPA: {student.gpa}
            </span>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-primary-green text-sm font-medium">{student.status}</div>
          <div className="text-gray-500 text-xs">Joined {student.joinDate}</div>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;