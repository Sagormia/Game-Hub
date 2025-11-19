import { useEffect, useState } from "react"
import GameCard from "../../component/GameCard";


export default function GamesSec() {
    const [games, setGames] = useState([]);
    useEffect(() => {
        fetch("games.json").then(res => res.json()).then(data => setGames(data))
    }, [])

    const sortedGames = games?.sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings)).slice(0, 4);

    return (
        <>
            <section className="pt-10 pb-20">
                <div className="container mx-auto">
                    <div className="text-center">
                        <h2 className="text-4xl font-bold text-black mb-10">Popular Games</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {
                            sortedGames.map(game => <GameCard key={game.id} game={game}></GameCard>)
                        }
                    </div>
                </div>
            </section>
        </>
    )
}
