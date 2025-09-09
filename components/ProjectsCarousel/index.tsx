import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import ReactSimplyCarousel from "react-simply-carousel";
import { ProjectType } from "../../helpers/types";
import ArrowLeft from "../svg/ArrowLeft";
import ArrowRight from "../svg/ArrowRight";
import styles from "./ProjectsCarousel.module.scss";

interface carouselProps {
  onOpenProject: Function;
  projects: Array<ProjectType>;
}
const ProjectsCarousel = ({ onOpenProject, projects }: carouselProps) => {
  const [activeProjectSlide, setActiveProjectSlide] = React.useState(0);

  const handleNextSlide = () => {
    if (activeProjectSlide === projects.length - 1) {
      return setActiveProjectSlide(0);
    }
    setActiveProjectSlide(activeProjectSlide + 1);
  };
  const handlePrevSlide = () => {
    if (activeProjectSlide === 0) {
      return setActiveProjectSlide(projects.length - 1);
    }
    setActiveProjectSlide(activeProjectSlide - 1);
  };
  const tiltEffectSettings = {
    max: 10, // max tilt rotation (degrees (deg))
    perspective: 6000, // transform perspective, the lower the more extreme the tilt gets (pixels (px))
    scale: 1, // transform scale - 2 = 200%, 1.5 = 150%, etc..
    speed: 500, // speed (transition-duration) of the enter/exit transition (milliseconds (ms))
    easing: "cubic-bezier(.03,.98,.52,.99)", // easing (transition-timing-function) of the enter/exit transition
  };

  function cardMouseEnter(event: any) {
    setTransition(event);
  }

  function cardMouseMove(event: any) {
    const card = event.currentTarget;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const centerX = card.offsetLeft + cardWidth / 2;
    const centerY = card.offsetTop + cardHeight / 2;
    const mouseX = event.clientX - centerX;
    const mouseY = event.clientY - centerY;
    const rotateXUncapped =
      (+1 * tiltEffectSettings.max * mouseY) / (cardHeight / 2);
    const rotateYUncapped =
      (-1 * tiltEffectSettings.max * mouseX) / (cardWidth / 2);
    const rotateX =
      rotateXUncapped < -tiltEffectSettings.max
        ? -tiltEffectSettings.max
        : rotateXUncapped > tiltEffectSettings.max
        ? tiltEffectSettings.max
        : rotateXUncapped;
    const rotateY =
      rotateYUncapped < -tiltEffectSettings.max
        ? -tiltEffectSettings.max
        : rotateYUncapped > tiltEffectSettings.max
        ? tiltEffectSettings.max
        : rotateYUncapped;
    // Detect Chrome
    let chromeAgent = navigator.userAgent.indexOf("Chrome") > -1;
    // Detect Safari
    let safariAgent =
      navigator.userAgent.indexOf("Safari") > -1 && !chromeAgent;

    card.style.transform = `perspective(${
      tiltEffectSettings.perspective
    }px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) 
    translateZ(${
      safariAgent ? `${cardWidth / 8}px` : 0
    } )                          
    scale3d(${tiltEffectSettings.scale}, ${tiltEffectSettings.scale}, ${
      tiltEffectSettings.scale
    })`;
  }

  function cardMouseLeave(event: any) {
    event.currentTarget.style.transform = `perspective(${tiltEffectSettings.perspective}px) rotateX(0deg) translateZ(0) rotateY(0deg) scale3d(1, 1, 1)`;
    setTransition(event);
  }

  function setTransition(event: any) {
    const card = event.currentTarget;
    clearTimeout(card.transitionTimeoutId);
    card.style.transition = `transform ${tiltEffectSettings.speed}ms ${tiltEffectSettings.easing}`;
    card.transitionTimeoutId = setTimeout(() => {
      card.style.transition = "";
    }, tiltEffectSettings.speed);
  }

  return (
    <>
      <ReactSimplyCarousel
        activeSlideIndex={activeProjectSlide}
        onRequestChange={setActiveProjectSlide}
        infinite={false}
        itemsToShow={1}
        itemsToScroll={1}
        containerProps={{
          style: {
            width: "100%",
            justifyContent: "center",
            position: "relative",
          },
        }}
        itemsListProps={{
          style: {
            background: "var(--bg)",
          },
        }}
        //maybe use this to animate the slide effect
        // activeSlideProps={{
        //   style: {
        //     display: "none",
        //     background: "red",
        //   },
        // }}
        forwardBtnProps={{
          show: false,
        }}
        backwardBtnProps={{
          show: false,
        }}
        // speed={600}
        easing="linear"
        hideNavIfAllVisible={false}
      >
        {projects.map((project) => (
          <AnimatePresence key={project.id}>
            <m.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ type: "tween", duration: 0.5, ease: "easeOut" }}
              className={styles.project}
              onMouseEnter={cardMouseEnter}
              onMouseLeave={cardMouseLeave}
              onMouseMove={cardMouseMove}
            >
              <div className={styles.infos}>
                <span className={styles.categories}>
                  {project.categories.map((category: any) => (
                    <span key={category.sys.id}>
                      <Link href={category.fields.link}>
                        {category.fields.name}
                      </Link>
                      <i>, </i>
                    </span>
                  ))}
                </span>
                <p>{project.title}</p>
                <button onClick={() => onOpenProject(project)}>
                  Show project <ArrowRight></ArrowRight>
                </button>
              </div>
              <Image
                src={`https:${project.cover.fields.file.url}`}
                alt={project.title}
                width={1000}
                height={750}
                // fill
              ></Image>
            </m.div>
          </AnimatePresence>
        ))}
      </ReactSimplyCarousel>
      <div className={`container ${styles.carouselControl} `}>
        <div className={styles.buttonsWrapper}>
          <span onClick={handlePrevSlide}>
            <ArrowLeft></ArrowLeft>
          </span>
          <span onClick={handleNextSlide}>
            <ArrowRight></ArrowRight>
          </span>
        </div>
      </div>
    </>
  );
};
export default ProjectsCarousel;
