import Banner from "../../component/Banner";
import Newsletter from "../../component/Newsletter";
import useTitle from "../../hooks/useTitle";
import GamesSec from "./GamesSec";

export default function Home() {
    useTitle(" Home");
    return (
        <>
            <Banner></Banner>
            <GamesSec></GamesSec>
            <Newsletter></Newsletter>
        </>
    )
}
