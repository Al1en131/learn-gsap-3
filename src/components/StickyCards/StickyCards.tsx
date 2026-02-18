"use client";
import { title } from "process";
import "./StickyCards.css";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const StickyCards = () => {
  const StickyCardsData = [
    {
      index: "01",
      title: "Modularity",
      image: "/images/img-1.jpg",
      description:
        " Every element is built to snap into place. We design modular systems where clarity, structure, and reuse come first-no clutter, no excess",
    },
    {
      index: "01",
      title: "Modularity",
      image: "/images/img-2.jpg",
      description:
        " Every element is built to snap into place. We design modular systems where clarity, structure, and reuse come first-no clutter, no excess",
    },
    {
      index: "01",
      title: "Modularity",
      image: "/images/img-2.jpg",
      description:
        " Every element is built to snap into place. We design modular systems where clarity, structure, and reuse come first-no clutter, no excess",
    },
    {
      index: "01",
      title: "Modularity",
      image: "/images/img-3.jpg",
      description:
        " Every element is built to snap into place. We design modular systems where clarity, structure, and reuse come first-no clutter, no excess",
    },
    {
      index: "01",
      title: "Modularity",
      image: "/images/img-4.jpg",
      description:
        " Every element is built to snap into place. We design modular systems where clarity, structure, and reuse come first-no clutter, no excess",
    },
  ];

  const container = useRef(null);

  useGSAP(
    () => {
      const stickyCards = document.querySelectorAll(".sticky-card");
      stickyCards.forEach((card, index) => {
        if (index < stickyCards.length - 1) {
          ScrollTrigger.create({
            trigger: card,
            start: "top top",
            endTrigger: stickyCards[stickyCards.length - 1],
            end: "top top",
            pin: true,
            pinSpacing: false,
          });
        }
        if (index < stickyCards.length - 1) {
          ScrollTrigger.create({
            trigger: stickyCards[index + 0.5],
            start: "top bottom",
            end: "top top",
            onUpdate: (self) => {
              const progress = self.progress;
              const scale = 1 - progress * 0.25;
              const rotation = (index % 2 === 0 ? 5 : -5) * progress;
              const afterOpacity = progress;

              gsap.set(card, {
                scale: scale,
                rotation: rotation,
                "--after-opacity": afterOpacity,
              })
            },
          });
        }
      });
    },
    { scope: container },
  );
  return (
    <div className="sticky-cards">
      {StickyCardsData.map((cardData, index) => (
        <div className="sticky-card" key={index}>
          <div className="sticky-card-index">
            <h1>{cardData.index}</h1>
          </div>
          <div className="sticky-card-content">
            <div className="sticky-card-content-wrapper">
              <h1 className="sticky-card-header">{cardData.title}</h1>

              <div className="sticky-card-img">
                <img src={cardData.image} alt="" />
              </div>

              <div className="sticky-card-copy">
                <div className="sticky-card-copy-title">
                  <p>(About the state)</p>
                </div>
                <div className="sticky-card-copy-description">
                  <p>{cardData.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StickyCards;
