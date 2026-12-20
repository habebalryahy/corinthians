import "./GamingLaibrary.css"
import GamingLaibraryData from "../../Data/GamingLaibraryData"
import { GamingLaibraryCard, SectionHeader, SectionWrapper } from '../../components/index'
const GamingLaibrary = () => {
    const cards = GamingLaibraryData.map(card => {
        return <GamingLaibraryCard key={card.id} image={card.image} title={card.title} categure={card.categure} date_added={card.date_added} hour_played={card.hour_played} download={card.download} />
    })
    return (
        <>
            <SectionWrapper>
                <SectionHeader>GamingLaibrary </SectionHeader>
                <div className='gaming-library-cards'>


                    {cards}


                </div>
            </SectionWrapper>
        </>
    )
}

export default GamingLaibrary