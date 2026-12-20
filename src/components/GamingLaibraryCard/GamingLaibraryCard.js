import "./GamingLaibraryCard.css"
import { SecondaryButton } from '../../components/index'
const GamingLaibraryCard = (props) => {
    return (
        <div className='gaming-library-card'><ul>
            <li className='gaming-library-item-image'><img src={props.image} alt='' /></li>
            <li> <h4><span> {props.title}</span></h4></li>
            <li> <h4>date_added  <span> {props.date_added}</span></h4></li>
            <li> <h4>hour_played  <span>  {props.hour_played}</span></h4></li>
            <li> <h4>curretly <span>{props.download}</span></h4></li>
            <SecondaryButton>download</SecondaryButton>
        </ul>

        </div>
    )
}

export default GamingLaibraryCard