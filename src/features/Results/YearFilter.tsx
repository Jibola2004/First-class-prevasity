
import { useStudentResults } from '../../context/StudentResultContext';


const YearFilter = () => {
    const {data,activeYear,setActiveYear} = useStudentResults()
  return (
    <div className="flex justify-center mb-12">
      <div className="flex flex-wrap justify-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
        {Object.keys(data)
          .sort((a, b) => b.localeCompare(a)) // Sorts years from newest to oldest
          .map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
                activeYear === year
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105'
                  : 'text-gray-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {year} Batch
            </button>
          ))}
      </div>
    </div>
  );
};

export default YearFilter;