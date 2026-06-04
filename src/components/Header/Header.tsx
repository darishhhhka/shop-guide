import { ICONS_HEADER } from "../../constants/constants";
import { Button } from "../Button/Button";
import "./Header.scss";

export const Header = () => {
  return (
    <header className="header">
      <div className="header__icons">
        {ICONS_HEADER.map((link) => (
          <img key={link} src={link} />
        ))}
      </div>
      <Button className="header__btn" size="xl" weight="xl" variant="outline">
        Стать партнером
      </Button>
    </header>
  );
};
