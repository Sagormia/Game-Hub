"use client";

import { useEffect, useState } from "react";
import GameCard from "../../component/GameCard";
import useTitle from "../../hooks/useTitle";

export default function Games() {
    const [games, setGames] = useState([]);
    const [search, setSearch] = useState("");
    useTitle("Games");

    useEffect(() => {
        fetch("/games.json")
            .then((res) => res.json())
            .then((data) => setGames(data));
    }, []);

    const filteredGames = games.filter((game) =>
        game.title.toLowerCase().includes(search.trim().toLowerCase())
    );


    return (
        <>
            <section className="relative bg-black">
                <img
                    src="https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg"
                    alt="Games Banner"
                    className="w-full h-64 md:h-96 object-cover opacity-50"
                />
                <div className="absolute inset-0 px-4 flex items-center justify-center">
                    <h1 className="text-3xl md:text-5xl text-white font-bold text-center drop-shadow-lg">
                        Explore Top Rated Games
                    </h1>
                </div>
            </section>

            {/* Search */}
            <section className="container mt-8">
                <div className="max-w-md mx-auto">
                    <input
                        type="text"
                        placeholder="Search by title or category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
                    />
                </div>
            </section>

            {/* Game Cards */}
            <section className="container mt-8 pb-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {filteredGames.map((game) => (
                        <GameCard key={game.id} game={game} />
                    ))}
                </div>
            </section>
        </>
    );
}
