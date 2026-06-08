import phone1 from "../../assets/our-promotion-phone-1.png";
import phone2 from "../../assets/our-promotion-phone-2.png";
import { Title } from "../Title/Title";
import "./OurPromotionsSection.scss";

export const OurPromotionsSection = () => {
  return (
    <section className="our-promotion">
      <div className="container">
        <div className="our-promotion__info">
          <Title>Наши акции</Title>
          <p className="our-promotion__description">
            Каждый день в Москве проходят распродажи. В акциях и скидках
            дня могут принимать участие любые группы товаров. Особенно популярны
            распродажи одежды и обуви, распродажи мебели, распродажи сумок.
          </p>
        </div>
        <div className="our-promotion__phones">
          <img className="our-promotion__phones_1" src={phone1} alt="" />
          <img className="our-promotion__phones_2" src={phone2} alt="" />
        </div>
      </div>
    </section>
  );
};
