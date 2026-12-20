import "./Home.css"
import { Hero, MostPopular, GamingLaibrary } from '../../section/index'
const Home = () => {
    return (
        <>
            <h1>HOME PAGE</h1>
            <Hero />
            <MostPopular />
            <GamingLaibrary />
        </>
    )
}

export default Home