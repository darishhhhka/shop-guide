import { Button } from "../Button/Button";
import "./HomeCard.scss";
import googlePlay from "../../assets/icon-google-play.svg";
import appStore from "../../assets/icon-app-store.svg";
import phone from "../../assets/iPhone-white.png";
import imageInPhone from "../../assets/image-in-phone.png";
import arrow from "../../assets/arrow.svg";

export const HomeCard = () => {
  return (
    <div className="home-card">
      <div className="home-card__info">
        <div className="home-card__tag">
          <p>Только лучшие акции</p>
        </div>
        <h1 className="home-card__title">
          Shop<span className="home-card__title_bold">Guide</span>
        </h1>
        <div className="home-card__loading">
          <div className="home-card__line"></div>
          <span>Загрузить</span>
          <div className="home-card__line"></div>
        </div>
        <div className="home-card__download">
          <img src={appStore} alt="get in goole play" />
          <img src={googlePlay} alt="get in app store" />
        </div>
      </div>
      <div className="phone-width-img">
        <img className="phone-width-img__phone" src={phone} alt="" />
        <img className="phone-width-img__screen" src={imageInPhone} alt="" />
      </div>
      <Button weight="xl" size="sm" className="home-card__btn" variant="fill">
        <a className="home-card__link-in-btn" href="#advantage">
          Вниз
          <img src={arrow} alt="" />
          Вниз
        </a>
      </Button>
    </div>
  );
};
