import "./AdvantsgeCard.scss";

type Props = { img: string; title: string; subtitle: string };

export const AdvantageCard = ({ img, title, subtitle }: Props) => {
  return (
    <div className="advantage-card">
      <img className="advantage-card__img" src={img} alt="" />
      <p className="advantage-card__title">{title}</p>
      <p className="advantage-card__subtitle">{subtitle}</p>
    </div>
  );
};
