import React from 'react';

const StudentCard = ({ student, onClick, onDelete }) => {
  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete(student.id);
  };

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
          <div className="text-gray-500 text-xs">Joined {student.joinDate}</div>
        </div>

        {/* Delete Button */}
        <button
          onClick={handleDeleteClick}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200 transform hover:scale-110 ml-2 opacity-0 group-hover:opacity-100 focus:opacity-100"
          title="Delete Student"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default StudentCard;