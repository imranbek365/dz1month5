import "./banner.scss";
import bannerImage from "../img/Browse everything..png";
import image from "../img/Ipad.png"

const Banner = () => {
    return (
        <div className="banner">
            <h1>Browse everything.</h1>
            <img src={image} alt="" />
        </div>
    );
};




export default Banner;