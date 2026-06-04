import { Button } from "../Button/Button";
import "./Footer.scss";
import message from "../../assets/icon-message.svg";

export const Footer = () => {
  return (
    <footer className="container-bg footer">
      <div className="container ">
        <div className="footer__copyright">
          <p>2016 © shopguide </p>
          <div className="footer__links">
            <a className="footer__links_white" href="">
              политика конфиденциальности
            </a>
            <a className="footer__links_white" href="">
              правила пользования
            </a>
          </div>
        </div>

        <Button className="footer__btn" variant="outline" size="md">
          <img src={message} alt="" />
          Связаться с нами
        </Button>
      </div>
    </footer>
  );
};
