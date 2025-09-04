import { useNavigate } from "react-router-dom";

function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-violet-300 px-4">
      <h1 className="text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 drop-shadow-md text-center">
        Welcome to the Quiz App 😊
      </h1>
      <p className="text-lg text-gray-700 mb-6 text-center max-w-lg w-full">
        Test Your Knowledge!!!
      </p>
      <button
        className="mt-6 px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 bg-violet-600 text-xl sm:text-2xl md:text-3xl text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition duration-300 transform hover:scale-105"
        onClick={() => navigate("/quiz")}
      >
        Start Quiz
      </button>
    </div>
  );
}

export default HomeScreen;
