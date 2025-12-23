import { useParams } from "react-router";

const CourseDetails = () => {
  const { id } = useParams();

  return (
    <div className="mt-10 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold">Course Details</h2>
      <p className="mt-2 text-gray-600">Course ID: {id}</p>
    </div>
  );
};

export default CourseDetails;
