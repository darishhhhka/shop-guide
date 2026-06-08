import { useEffect, useRef, useState } from "react";
import { BRENDS } from "../../constants/constants";
import "./BrandSection.scss";
import arrowLeft from "../../assets/arrow-left.svg";
import arrowRight from "../../assets/arrow-right.svg";
import { Title } from "../Title/Title";

export const BrendSection = () => {
  const [showArrow, setShowArrow] = useState<boolean>(false);
  const viewport = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => {
      if (!viewport.current || !container.current) return;
      setShowArrow(
        container.current.scrollWidth > viewport.current.clientWidth,
      );
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!container.current) return;

    container.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="brands">
      <Title>Наши партнеры</Title>

      <div className="brands_bg-red">
        <div className="brands__viewport" ref={viewport}>
          {showArrow && (
            <div
              onClick={() => scroll("left")}
              className="brands__arrow brands__arrow_left"
            >
              <img src={arrowLeft} alt="" />
            </div>
          )}
          <div ref={container} className="container">
            {BRENDS.map((b) => (
              <img className="brands__brand" key={b} src={b} />
            ))}
          </div>
          {showArrow && (
            <div
              onClick={() => scroll("right")}
              className="brands__arrow brands__arrow_right"
            >
              <img src={arrowRight} alt="" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
