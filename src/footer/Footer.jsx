import "./footer.scss";
import chel from "../img/Logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <nav className="footer__nav">
        <a href="#">Benefits</a>
        <a href="#">Specifications</a>
        <a href="#">How-to</a>
      </nav>

      <div className="footer__bottom">
        <div className="footer__left">
          <img src={chel} alt="Logo" className="footer__logo" />
          <p>© Area. <span>2025</span></p>
        </div>
        <p className="footer__rights">All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
