import "./App.scss";
import { AdvantageSection } from "./components/AdvantageSection/AdvantageSection";
import { BrendSection } from "./components/BrendsSection/BreandSection";
import { FeaturesSection } from "./components/FeaturesSection/FeaturesSection";
import { Footer } from "./components/Footer/Footer";
import { HomeScreen } from "./components/HomeScreen/HomeScreen";
import { OurPromotionsSection } from "./components/OurPromotionsSection/OurPromotionsSection";
import { PartnershipSection } from "./components/PartnershipSection/PartnershipSection";

function App() {
  return (
    <div>
      <HomeScreen />
      <AdvantageSection />
      <FeaturesSection />
      <OurPromotionsSection />
      <BrendSection />
      <PartnershipSection />
      <Footer />
    </div>
  );
}

export default App;
