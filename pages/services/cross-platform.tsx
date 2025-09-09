import { Entry } from "contentful";
import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  useDisclosure,
} from "@chakra-ui/react";
import ProjectModal from "../../components/ProjectModal";
import ProjectsCarousel from "../../components/ProjectsCarousel";
import Book from "../../components/svg/Book";
import Minus from "../../components/svg/Minus";
import Plus from "../../components/svg/Pus";
import client from "../../helpers/contentfulClient";
import { ProjectType } from "../../helpers/types";
import twitterLogo from "../../public/img//twitter-logo-com-2.png.webp";
import airbnbLogo from "../../public/img/airbnblogocom-3.png.webp";
import comitaCover from "../../public/img/comita_app.webp";
import heroImg from "../../public/img/cross-platform-hero.png.webp";
import developerImg from "../../public/img/developer_male.webp";
import metaLogo from "../../public/img/meta-logo-fb-1.png.webp";
import uberLogo from "../../public/img/uberlogocom-3.png.webp";
import styles from "../../styles/CrossPlatform.module.scss";

const CrossPlatform = ({ projects }: { projects: ProjectType[] }) => {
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

  return (
    <>
      <Head>
        <title>React Native Cross-platform • Nxtya</title>
        <meta
          name="description"
          content="Nxtya Agence de développement mobile pour iOS et android, Native Swift et Kotlin ou cross-platform avec React Native"
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/cross-platform/"
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Nxtya agence de développement React Native Cross-platform"
        />
        <meta
          property="og:description"
          content="Nxtya Agence de développement des applications mobile pour iOS et android avec React Native"
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/cross-platform/"
        />
        <meta
          name="twitter:title"
          content="Nxtya agence de développement React Native Cross-platform"
        />
        <meta
          name="twitter:description"
          content="Nxtya Agence de développement des applications mobile pour iOS et android avec React Native"
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="2 minutes" />
      </Head>
      <main>
        <div className={`hero ${styles.hero}`}>
          <div className="container">
            <m.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring" }}
              className="introduction"
            >
              <h1>Applications android et iOS développées avec React Native</h1>
              <Button size={"lg"} rightIcon={<Book></Book>}>
                <Link href="/portfolio">portfolio</Link>
              </Button>
            </m.div>

            <m.div
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring" }}
              className="heroImg"
            >
              <Image priority src={heroImg} alt="cross platform"></Image>
            </m.div>
          </div>

          <section className={`container ${styles.whyReactNative}`}>
            <m.div
              initial={{
                opacity: 0,
                x: -40,
                y: -40,
                rotate: -5,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
              }}
              transition={{ type: "spring", duration: 1.5 }}
              className={styles.img}
            >
              <Image src={developerImg} fill alt="developer"></Image>
            </m.div>
            <m.div
              initial={{
                opacity: 0,
                x: 40,
                y: 40,
                rotate: -5,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
              }}
              transition={{ type: "spring", duration: 1.5 }}
              className={styles.insights}
            >
              <div className="title">
                <h1>Pourquoi React Native ?</h1>
              </div>
              <Accordion defaultIndex={[0]} allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <h2>
                        <AccordionButton>
                          {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                          <Box as="span" flex="1" textAlign="left">
                            Une mise sur le marché plus rapide
                          </Box>
                        </AccordionButton>
                      </h2>
                      <AccordionPanel pb={4}>
                        Grâce à react native, nous pouvons fournir des
                        applications mobiles pour iOS et Android plus
                        rapidement, en production et même lors des mises à jour
                        et de la correction des bogues, c'est pourquoi les plus
                        grandes entreprises numériques du monde comme Meta
                        l'utilisent.
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>

                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <h2>
                        <AccordionButton>
                          {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                          <Box as="span" flex="1" textAlign="left">
                            Base de code unique
                          </Box>
                        </AccordionButton>
                      </h2>
                      <AccordionPanel pb={4}>
                        Créer des applications mobiles à l'aide de React native,
                        c'est comme écrire du code une seule fois et l'exécuter
                        partout, une seule base de code qui élimine les conflits
                        entre les plateformes, en termes de conception, de
                        fonctionnalités et d'applications.
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
            </m.div>
          </section>
        </div>
        <section className={`container ${styles.companies}`}>
          <div>
            <h1>Entreprises utilisant React native</h1>
          </div>
          <div>
            <Link href="https://about.meta.com/" target={"_blank"}>
              <Image src={metaLogo} alt="meta"></Image>
            </Link>
            <Link href="https://www.uber.com/it/en/" target={"_blank"}>
              <Image src={uberLogo} alt="uber"></Image>
            </Link>
          </div>

          <div>
            <Link href="https://twitter.com/home" target={"_blank"}>
              <Image src={twitterLogo} alt="twitter"></Image>
            </Link>

            <Link href="https://aribnb.com/" target={"_blank"}>
              <Image src={airbnbLogo} alt="airbnb"></Image>
            </Link>
          </div>
        </section>
        <section className={`${styles.showcase}`}>
          <div className={`container `}>
            <div className="title">
              <span>Vitrine</span>
              <h1>Nos projets récents.</h1>
            </div>
            {/* projects carousel  */}
            <ProjectsCarousel
              projects={projects}
              onOpenProject={onOpenProject}
            ></ProjectsCarousel>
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
      </main>
    </>
  );
};
export default CrossPlatform;

export async function getStaticProps() {
  const response = await client.getEntries({
    content_type: "project",
  });
  return {
    props: {
      projects: response.items
        .filter(
          (item: Entry<any>) =>
            !!item.fields.categories.find(
              (category: any) => category.fields.name === "Mobile"
            )
        )
        .map((item: Entry<any>) => ({
          ...item.fields,
          id: item.sys.id,
        })),
    },
  };
}
