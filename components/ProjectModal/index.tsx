import { m } from "framer-motion";
import Link from "next/link";
import React from "react";
import ReactSimplyCarousel from "react-simply-carousel";
import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
} from "@chakra-ui/react";
import { ProjectType } from "../../helpers/types";
import ArrowLeft from "../svg/ArrowLeft";
import ArrowRight from "../svg/ArrowRight";
import styles from "./ProjectModal.module.scss";

interface modalProps {
  isOpen: boolean;
  onOpen?: boolean;
  onClose: () => void;
  project: ProjectType;
}
const ProjectModal = ({ isOpen, onClose, project }: modalProps) => {
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };
  const paragraphVariants = {
    initial: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };
  const [activePicture, setActivePicture] = React.useState(0);
  const handleNextPic = () => {
    if (activePicture === project.images.length - 1) {
      return setActivePicture(0);
    }
    setActivePicture(activePicture + 1);
  };
  const handlePrevPic = () => {
    if (activePicture === 0) {
      return setActivePicture(project.images.length - 1);
    }
    setActivePicture(activePicture - 1);
  };

  return (
    <Modal onClose={onClose} size={"full"} isOpen={isOpen}>
      <ModalOverlay />
      <ModalContent style={{ padding: 0 }}>
        <ModalCloseButton style={{ color: "white", zIndex: 1 }} />
        <ModalBody className={styles.modalContent}>
          <div className={styles.pictures}>
            <ReactSimplyCarousel
              activeSlideIndex={activePicture}
              onRequestChange={setActivePicture}
              itemsToShow={1}
              itemsToScroll={1}
              containerProps={{
                style: {
                  width: "100%",
                  justifyContent: "center",
                  position: "relative",
                },
              }}
              // itemsListProps={{
              //   style: {
              //   },
              // }}
              //maybe use this to animate the slide effect
              activeSlideProps={{
                style: {},
              }}
              forwardBtnProps={{
                show: false,
              }}
              backwardBtnProps={{
                show: false,
              }}
              speed={800}
              easing="cubic-bezier(.645,.045,.355,1)"
              hideNavIfAllVisible={false}
            >
              {project.images.map((image, i) => (
                <div
                  key={i}
                  className={styles.picture}
                  style={{
                    background: `url("https:${image.fields.file.url}") no-repeat center center`,
                    backgroundSize: "cover",
                  }}
                ></div>
              ))}
            </ReactSimplyCarousel>
            {project.images.length > 1 && (
              <div className={` ${styles.carouselControl} `}>
                <div className={styles.buttonsWrapper}>
                  <span onClick={handlePrevPic}>
                    <ArrowLeft></ArrowLeft>
                  </span>
                  <span onClick={handleNextPic}>
                    <ArrowRight></ArrowRight>
                  </span>
                </div>
              </div>
            )}
          </div>

          <m.div
            variants={containerVariants}
            initial="initial"
            whileInView="show"
            className={styles.projectDetails}
          >
            <m.p variants={paragraphVariants} className={styles.headlineMeta}>
              {project.categories.map((category: any) => (
                <Link href={category.fields.link} key={category.sys.id}>
                  {category.fields.name}
                  <span>,</span>
                </Link>
              ))}
              <span>.</span>
              {new Date(project.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </m.p>
            <m.p variants={paragraphVariants} className={styles.projectTitle}>
              {project.title}
            </m.p>
            <m.p
              variants={paragraphVariants}
              className={styles.projectDescription}
            >
              {project.description}
            </m.p>
            <div className={styles.projectMeta}>
              <ul>
                {Object.keys(project.metadata).map((metadata: string) => (
                  <m.li variants={paragraphVariants} key={metadata}>
                    <p className={styles.title}> {metadata} </p>
                    <p className={styles.value}>
                      {/*  @ts-ignore */}
                      {project.metadata[metadata]}
                    </p>
                  </m.li>
                ))}
              </ul>
            </div>
            <m.div variants={paragraphVariants}>
              <Link href={`/project/${project.id}`}>
                <Button
                  className={styles.seeMoreBtn}
                  variant={"link"}
                  rightIcon={<ArrowRight></ArrowRight>}
                >
                  Plus de détails
                </Button>
              </Link>
            </m.div>
          </m.div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
export default ProjectModal;
