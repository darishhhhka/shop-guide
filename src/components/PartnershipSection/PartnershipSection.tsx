import { Button } from "../Button/Button";
import "./PartnershipSection.scss";

export const PartnershipSection = () => {
  return (
    <section className="partnership-section">
      <div className="partnership-section__text">
        <p>Хотите стать партнёром?</p>
        <p>Напишите нам и про ваши акции узнают все.</p>
      </div>
      <Button size="xl" weight="xl" variant="fill">
        СТАТЬ ПАРТНЕРОМ
      </Button>
    </section>
  );
};
