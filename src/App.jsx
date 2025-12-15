import PropTypes from "prop-types";
import "./index.css"

export default function App({name = "Nasrin"}){
  return(
    <div className="app">
      {name}
    </div>
  )
}
App.propTypes = {
    name: PropTypes.string.isRequired,
  }

