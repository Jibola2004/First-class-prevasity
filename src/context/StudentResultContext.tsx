import  { createContext, useContext, useState, type ReactNode, useMemo } from 'react';

// Define the structure of a student score
interface StudentResult {
  name: string;
  total: number;
  scores: {
    ENG: number;
    PHY: number;
    BIO?: number;
    CHEM: number;
    MAT?: number;
  };
}

interface ResultsData {
  [year: string]: StudentResult[];
}

interface StudentResultContextType {
  activeYear: string;
  setActiveYear: (year: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filteredStudents: StudentResult[];
  data: ResultsData;
}

const StudentResultContext = createContext<StudentResultContextType | undefined>(undefined);

export const StudentResultProvider = ({ children }: { children: ReactNode }) => {
  const [activeYear, setActiveYear] = useState('2022');
  const [searchTerm, setSearchTerm] = useState('');

  // 5 Years of Data
 const data: ResultsData = {
    "2018": [
      { name: "Olawale Samson", total: 318, scores: { ENG: 65, PHY: 88, MAT: 85, CHEM: 80 } },
      { name: "Bello Amina", total: 312, scores: { ENG: 70, PHY: 82, BIO: 80, CHEM: 80 } },
      { name: "Chinedu Victor", total: 309, scores: { ENG: 62, PHY: 85, MAT: 88, CHEM: 74 } },
      { name: "Tunde Ayomide", total: 305, scores: { ENG: 60, PHY: 80, BIO: 85, CHEM: 80 } },
      { name: "Grace Ebube", total: 301, scores: { ENG: 68, PHY: 78, BIO: 75, CHEM: 80 } },
      { name: "Sanni Kareem", total: 298, scores: { ENG: 58, PHY: 82, MAT: 80, CHEM: 78 } },
      { name: "Ibe Sandra", total: 295, scores: { ENG: 65, PHY: 75, BIO: 75, CHEM: 80 } },
      { name: "Jimoh Yusuf", total: 292, scores: { ENG: 60, PHY: 80, MAT: 75, CHEM: 77 } },
      { name: "Okon Rita", total: 289, scores: { ENG: 64, PHY: 70, BIO: 80, CHEM: 75 } },
      { name: "Abba Umar", total: 285, scores: { ENG: 55, PHY: 78, MAT: 77, CHEM: 75 } }
    ],
    "2019": [
      { name: "Nnamdi Collins", total: 324, scores: { ENG: 70, PHY: 90, MAT: 84, CHEM: 80 } },
      { name: "Adebayo Funmi", total: 319, scores: { ENG: 72, PHY: 85, BIO: 82, CHEM: 80 } },
      { name: "Emeka Junior", total: 315, scores: { ENG: 65, PHY: 88, MAT: 82, CHEM: 80 } },
      { name: "Zainab Aliyu", total: 311, scores: { ENG: 75, PHY: 80, BIO: 78, CHEM: 78 } },
      { name: "Damilola Segun", total: 308, scores: { ENG: 68, PHY: 82, MAT: 80, CHEM: 78 } },
      { name: "Uche Chioma", total: 304, scores: { ENG: 70, PHY: 78, BIO: 76, CHEM: 80 } },
      { name: "Femi Shola", total: 300, scores: { ENG: 62, PHY: 85, MAT: 78, CHEM: 75 } },
      { name: "Amaka Joy", total: 297, scores: { ENG: 66, PHY: 75, BIO: 76, CHEM: 80 } },
      { name: "Sadiq Adamu", total: 293, scores: { ENG: 60, PHY: 80, MAT: 78, CHEM: 75 } },
      { name: "Ene Grace", total: 289, scores: { ENG: 65, PHY: 72, BIO: 77, CHEM: 75 } }
    ],
    "2020": [
      { name: "Adeleke Janet", total: 327, scores: { ENG: 62, PHY: 97, BIO: 79, CHEM: 89 } },
      { name: "Fakunle Dolapo", total: 323, scores: { ENG: 66, PHY: 97, BIO: 71, CHEM: 89 } },
      { name: "Omoniyi Marvellous", total: 322, scores: { ENG: 66, PHY: 99, MAT: 85, CHEM: 72 } },
      { name: "Samuel Oluwafunmibi", total: 317, scores: { ENG: 65, PHY: 95, BIO: 75, CHEM: 82 } },
      { name: "Lekwa Michael", total: 315, scores: { ENG: 63, PHY: 92, BIO: 74, CHEM: 86 } },
      { name: "Unaigwe Bright", total: 314, scores: { ENG: 62, PHY: 91, BIO: 70, CHEM: 91 } },
      { name: "Odetola Fathiu", total: 312, scores: { ENG: 59, PHY: 97, BIO: 71, CHEM: 85 } },
      { name: "Aladeloye Jeremiah", total: 307, scores: { ENG: 62, PHY: 88, BIO: 79, CHEM: 78 } },
      { name: "Ayodele Victoria", total: 298, scores: { ENG: 68, PHY: 97, BIO: 68, CHEM: 65 } },
      { name: "Aderinko Israel", total: 297, scores: { ENG: 56, PHY: 91, BIO: 68, CHEM: 82 } }
    ],
    "2021": [
      { name: "Chukwuma Emeka", total: 341, scores: { ENG: 72, PHY: 95, MAT: 92, CHEM: 82 } },
      { name: "Babatunde Ayo", total: 335, scores: { ENG: 70, PHY: 90, BIO: 88, CHEM: 87 } },
      { name: "Ibrahim Zainab", total: 329, scores: { ENG: 75, PHY: 85, BIO: 84, CHEM: 85 } },
      { name: "Olatunji Segun", total: 318, scores: { ENG: 68, PHY: 82, MAT: 88, CHEM: 80 } },
      { name: "Nwachukwu Chioma", total: 312, scores: { ENG: 71, PHY: 80, BIO: 79, CHEM: 82 } },
      { name: "Yusuf Ahmed", total: 309, scores: { ENG: 65, PHY: 88, MAT: 82, CHEM: 74 } },
      { name: "Eze Mary", total: 305, scores: { ENG: 74, PHY: 78, BIO: 76, CHEM: 77 } },
      { name: "Lawal Tunde", total: 301, scores: { ENG: 60, PHY: 85, BIO: 74, CHEM: 82 } },
      { name: "Okoro Blessing", total: 295, scores: { ENG: 66, PHY: 75, BIO: 74, CHEM: 80 } },
      { name: "Abubakar Sadiq", total: 288, scores: { ENG: 62, PHY: 78, MAT: 75, CHEM: 73 } }
    ],
    "2022": [
      { name: "Adewale Temitope", total: 345, scores: { ENG: 78, PHY: 92, MAT: 95, CHEM: 80 } },
      { name: "Okonkwo Ifeanyi", total: 338, scores: { ENG: 74, PHY: 88, BIO: 90, CHEM: 86 } },
      { name: "Musa Fatima", total: 331, scores: { ENG: 80, PHY: 85, BIO: 82, CHEM: 84 } },
      { name: "Salami Kareem", total: 324, scores: { ENG: 70, PHY: 88, MAT: 84, CHEM: 82 } },
      { name: "Williams Sarah", total: 319, scores: { ENG: 75, PHY: 80, BIO: 82, CHEM: 82 } },
      { name: "Effiong David", total: 315, scores: { ENG: 68, PHY: 84, MAT: 85, CHEM: 78 } },
      { name: "Umar Bashir", total: 310, scores: { ENG: 65, PHY: 85, BIO: 80, CHEM: 80 } },
      { name: "Popoola Yetunde", total: 304, scores: { ENG: 72, PHY: 78, BIO: 77, CHEM: 77 } },
      { name: "Ogunleye Femi", total: 299, scores: { ENG: 64, PHY: 80, MAT: 78, CHEM: 77 } },
      { name: "Danjuma Grace", total: 292, scores: { ENG: 67, PHY: 75, BIO: 75, CHEM: 75 } }
    ]
  };

  // We use useMemo to optimize performance so filtering only happens when 
  // the search term or year actually changes.
  const filteredStudents = useMemo(() => {
    return data[activeYear].filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, activeYear]);

  return (
    <StudentResultContext.Provider value={{ 
      activeYear, setActiveYear, searchTerm, setSearchTerm, filteredStudents, data 
    }}>
      {children}
    </StudentResultContext.Provider>
  );
};

// Custom hook for easy access
export const useStudentResults = () => {
  const context = useContext(StudentResultContext);
  if (!context) throw new Error("useStudentResults must be used within a StudentResultProvider");
  return context;
};