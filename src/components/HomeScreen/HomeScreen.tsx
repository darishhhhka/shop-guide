import { Header } from "../Header/Header";
import { HomeCard } from "../HomeCard/HomeCard";
import "./HomeScreen.scss";

export const HomeScreen = () => {
  return (
    <section className="home-screen container-bg">
      <div className="container">
        <Header />
        <HomeCard />
      </div>
    </section>
  );
};
