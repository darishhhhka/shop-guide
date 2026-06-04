import { ADVANTAGES } from "../../constants/constants";
import { AdvantageCard } from "../AdvantageCard/AdvantageCard";
import "./AdvantageSection.scss";

export const AdvantageSection = () => {
  return (
    <section id="advantage">
      <div className="container advantage-section">
        {ADVANTAGES.map((a) => (
          <AdvantageCard
            key={a.title}
            img={a.img}
            title={a.title}
            subtitle={a.subtitle}
          />
        ))}
      </div>
    </section>
  );
};
