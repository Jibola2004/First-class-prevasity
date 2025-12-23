
import ResultNav from "./ResultNav";
import YearFilter from "./YearFilter";
import StudentCard from "./StudentCard";
import { useStudentResults } from '../../context/StudentResultContext';
import { FaTrophy } from "react-icons/fa";


const Result = () => {
  const { filteredStudents, searchTerm } = useStudentResults();

  return (
    <section className="min-h-screen bg-slate-50">
      <ResultNav onBack={() => window.location.href = '/'} />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
                  <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
                    <FaTrophy className="text-yellow-500" />
                    <span>Success Stories</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
                    Celebrating Our High Achievers
                  </h2>
                  <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                    Here is some of our best students UTME results. We take pride in every point earned; 
                    witness the hard work and dedication of the students who have mastered their 
                    exams and secured their futures with First Class Prevasity.
                  </p>
                </div>

        <YearFilter />

        {/* Results Grid hooked to Context */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, idx) => (
              <StudentCard key={idx} student={student} />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-slate-400 font-bold">No results found for "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Result;