import { Entry, createClient } from "contentful";
import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Button, useDisclosure } from "@chakra-ui/react";
import ProjectModal from "../components/ProjectModal";
import ArrowRight from "../components/svg/ArrowRight";
import client from "../helpers/contentfulClient";
import { ProjectType } from "../helpers/types";
import tempImg from "../public/img/share-logo.webp";
import styles from "../styles/Portfolio.module.scss";
const Portfolio = ({ projects }: { projects: ProjectType[] }) => {
  const [floatingImage, setFloatingImage] = useState(tempImg.src);
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };
  const textVariants = {
    initial: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0 },
  };
  const [selectedProject, setselectedProject] = React.useState<ProjectType>();
  const {
    isOpen: isProjectModalOpen,
    onOpen,
    onClose: onCloseProjectModal,
  } = useDisclosure();

  const onOpenProject = (project: ProjectType) => {
    setselectedProject(project);
    onOpen();
  };
  const projectMouseMove = (e: any) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const projectDiv = e.currentTarget;
    const thumb = document.querySelector(
      `.${styles.floatingThumb}`
    ) as HTMLElement;
    const rect = e.target.getBoundingClientRect();
    const y = e.clientY - rect.top; //y position within the element.
    //whether the cursor is at the upper half of the hovered element
    const isCursorAtUpperHalf = y <= e.target.offsetHeight / 2;

    thumb.style.top = isCursorAtUpperHalf ? `${mouseY}px` : `${mouseY - y}px`;
    const floatingThumbX =
      mouseX +
      Number(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--floatingThumbOffset"
        )
      );
    thumb.style.left = `${floatingThumbX}px`;
    thumb.style.visibility = "visible";
    thumb.style.opacity = "1";
  };

  const projectMouseLeave = (e: any) => {
    // const projectDiv = e.currentTarget;
    const thumb = document.querySelector(
      `.${styles.floatingThumb} `
    ) as HTMLElement;
    thumb.style.top = "0";
    thumb.style.left = "0";
    thumb.style.visibility = "hidden";
    thumb.style.opacity = "0";
  };
  return (
    <>
      <Head>
        <title>Portfolio • Nxtya</title>
        <meta
          name="description"
          content="Nxty aagence de design et développement web et mobile, UX et UI design et développement sur mesure des site internet et applications mobile"
        />
        <link rel="canonical" href="https://nxtya.com/portfolio/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Portfolio Nxtya" />
        <meta
          property="og:description"
          content="Nxtya portfolio agence digital Agence de développement et UX UI Design web et mobile Native et cross-platform..."
        />
        <meta property="og:url" content="https://nxtya.com/portfolio/" />
        <meta name="twitter:title" content="Portfolio Nxtya" />
        <meta
          name="twitter:description"
          content="Nxtya portfolio agence digital Agence de développement et UX UI Design web et mobile Native et cross-platform..."
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="2 minutes" />
      </Head>
      <main>
        <section className={styles.portfolioWrapper}>
          <div className="container">
            <m.div
              variants={containerVariants}
              initial="initial"
              whileInView="show"
              className={styles.projects}
              id="safari_portfolio"
            >
              {projects.map((project, i) => (
                <m.div
                  variants={textVariants}
                  key={i}
                  className={styles.project}
                  onMouseLeave={projectMouseLeave}
                  onMouseMove={projectMouseMove}
                  onMouseEnter={() =>
                    setFloatingImage(`https:${project.cover.fields.file.url}`)
                  }
                  onClick={() => onOpenProject(project)}
                >
                  <span className={styles.count}>
                    {i < 10 ? `0${i + 1} ` : i + 1}
                  </span>
                  <h1> {project.title} </h1>
                </m.div>
              ))}
            </m.div>
            <div className={styles.floatingThumb}>
              <Image src={floatingImage} alt="cover" fill></Image>
            </div>
            {/* Projects modal */}
            {isProjectModalOpen && selectedProject && (
              <ProjectModal
                isOpen={isProjectModalOpen}
                onClose={onCloseProjectModal}
                project={selectedProject}
              ></ProjectModal>
            )}
          </div>
        </section>
        <section className={`alt ${styles.contact}`}>
          <div className="container">
            <div className={styles.wrapper}>
              <div className="title alt">
                <h1>Contactez-nous</h1>
              </div>
              <Button
                size={"lg"}
                variant="alt"
                rightIcon={<ArrowRight></ArrowRight>}
              >
                <Link href="/contact">Obtenir une offre</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Portfolio;
export async function getStaticProps() {
  const response = await client.getEntries({ content_type: "project" });
  return {
    props: {
      projects: response.items.map((item: Entry<any>) => ({
        ...item.fields,
        id: item.sys.id,
      })),
    },
  };
}
