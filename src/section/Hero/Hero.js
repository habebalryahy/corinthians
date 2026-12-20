import './Hero.css'
import { PrimaryButton } from '../../components/index'
const Hero = () => {
    return (
        <div className='hero-main'>
            <div className='hero-text'>
                <h6 className='hero-subtitle'>WELCOME TO CORINTHIANS</h6>
                <h4 className='hero-title'><em>browse</em> our pubular game here</h4>
                <PrimaryButton> browse  now</PrimaryButton>
                {/* <div className='main-button'><a href='browse.html'></a> browse</div> */}

            </div>
        </div>
    )
}




export default Hero