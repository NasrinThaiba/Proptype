import "./index.css"
import PropTypes from "prop-types"
export default function UserCard({
    name = "Nasrin",
    age = 20,
    isAllowed = true,
    onClick,
}){
    return(
        <div className="user-card">
            <h4> Name : {name}</h4>
            <h5> Age : {age}</h5>
            <h6> Allow : {isAllowed ? "yes" : "no" }</h6>
            <button onClick = {onClick}>Submit</button>
        </div>
    )
}

UserCard.propTypes = {
    name : PropTypes.string.isRequired,
    age : PropTypes.number.isRequired,
    isAllowed : PropTypes.bool,
    onClick : PropTypes.func.isRequired
}