import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import useTitle from "../../hooks/useTitle";

export default function GameDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => {
                setGames(data);
                setLoading(false);
            });
    }, []);

    const game = games.find((g) => g.id === id);
    useTitle(game?.title);

    if (loading) {
        return (
            <div className="py-10 flex justify-center"><span className="loading loading-bars loading-md"></span></div>
        );
    }

    if (!game) {
        return (
            <div className="flex flex-col justify-center items-center h-screen">
                <p className="text-red-500 text-xl mb-4">Game not found!</p>
                <button
                    onClick={() => navigate("/games")}
                    className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                >
                    Back to Games
                </button>
            </div>
        );
    }

    return (
        <div className="py-16">
            <div className="container">
                <div className="w-full rounded-lg overflow-hidden shadow-lg mb-8">
                    <img
                        src={game.coverPhoto}
                        alt={game.title}
                        className="w-full h-64 md:h-96 object-cover"
                    />
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 md:p-10">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                        {game.title}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <span className="font-semibold">Category:</span> {game.category}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <span className="font-semibold">Developer:</span> {game.developer}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">
                        <span className="font-semibold">Rating:</span> {game.ratings} ⭐
                    </p>

                    <p className="text-gray-700 dark:text-gray-200 mt-4 leading-relaxed">
                        {game.description}
                    </p>

                    <a
                        href={game.downloadLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex justify-center items-center gap-x-2.5 py-3 px-5 text-white rounded-sm bg-[linear-gradient(125.04deg,#632EE3_5.68%,#9F62F2_88.38%)] font-semibold text-base transition hover:opacity-70 mt-6"
                    >
                        Download Game
                    </a>
                </div>
            </div>
        </div>
    );
}
