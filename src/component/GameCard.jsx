import { Link } from "react-router";
import { FaStar, FaGamepad } from "react-icons/fa";

const GameCard = ({ game }) => {
  const { id, title, coverPhoto, category, ratings, developer } = game;

  return (
    <Link
      to={`/game/${id}`}
      className="group bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative">
        <img
          src={coverPhoto}
          alt={title}
          className="w-full h-40 object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 right-2 bg-white text-black text-xs px-2 py-1 rounded-md flex items-center gap-1">
          <FaGamepad className="text-orange-400" />
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white line-clamp-1">
          {title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          {developer}
        </p>

        <div className="flex items-center gap-1">
          <FaStar className="text-yellow-400" />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {ratings}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default GameCard;
