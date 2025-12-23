import { useNavigate } from "react-router";

// components/CourseCard.tsx
type CourseCardProps = {
  id:number
  title: string;
  image: string;
};

const CourseCard = ({ id,title, image }: CourseCardProps) => {
    const navigate = useNavigate();
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
      <div className="mb-4">
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover rounded-lg"
        />
      </div>

      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        {title}
      </h2>

      <button onClick={() => navigate(`/courses/${id}`)} className="text-sm text-white w-full bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700">
        View
      </button>
    </div>
  );
};

export default CourseCard;
