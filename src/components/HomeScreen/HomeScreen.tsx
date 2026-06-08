import { Button } from "../Button/Button";
import { Header } from "../Header/Header";
import { HomeCard } from "../HomeCard/HomeCard";
import arrow from "../../assets/arrow.svg";
import "./HomeScreen.scss";

export const HomeScreen = () => {
  return (
    <section className="home-screen container-bg">
      <div className="container">
        <Header />
        <HomeCard />
      </div>
      <Button weight="xl" size="sm" className="home-screen__btn" variant="fill">
        <a className="home-screen__link-in-btn" href="#advantage">
          Вниз
          <img src={arrow} alt="" />
          Вниз
        </a>
      </Button>
    </section>
  );
};
