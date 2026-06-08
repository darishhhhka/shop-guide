import { useRef, useState } from "react";
import { FEATURES } from "../../constants/constants";
import "./FeaturesSection.scss";
import { motion } from "framer-motion";
import phone from "../../assets/iPhone-black.png";
import { Title } from "../Title/Title";

export const FeaturesSection = () => {
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);

  const tabs = useRef<HTMLDivElement>(null);
  const startTab = tabs.current?.getBoundingClientRect().left;
  const localeTab =
    tabs.current?.children[activeTabIndex].getBoundingClientRect().left;

  const offset = -(localeTab! - startTab!);

  return (
    <section className="features">
      <div className="features__phone-wrap">
        <div className="features__phone">
          <img className="features__img-phone" src={phone} alt="" />

          <motion.img
            className="features__phone-screen"
            key={activeTabIndex}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) {
                setActiveTabIndex((prev) =>
                  prev === FEATURES.length - 1 ? 0 : prev + 1,
                );
              }

              if (info.offset.x > 50) {
                setActiveTabIndex((prev) =>
                  prev === 0 ? FEATURES.length - 1 : prev - 1,
                );
              }
            }}
            src={FEATURES[activeTabIndex].img}
            alt=""
          />
        </div>
      </div>
      <div className="features__info">
        <motion.div
          ref={tabs}
          layout
          className="features__tabs"
          animate={{ x: offset }}
          transition={{ duration: 0.4 }}
        >
          {FEATURES.map((f, index) => (
            <motion.div
              key={f.title}
              onClick={() => setActiveTabIndex(index)}
              className={`features__tab ${activeTabIndex === index && "features__tab_active"}`}
            >
              <Title>{f.title}</Title>

              {activeTabIndex === index && (
                <div className="features__line"></div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="features__description"
          key={activeTabIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {FEATURES[activeTabIndex].descriptions}
        </motion.p>
      </div>
    </section>
  );
};
