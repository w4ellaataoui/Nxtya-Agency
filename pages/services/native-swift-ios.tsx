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
} from "@chakra-ui/react";
import ArrowRight from "../../components/svg/ArrowRight";
import Book from "../../components/svg/Book";
import Minus from "../../components/svg/Minus";
import Plus from "../../components/svg/Pus";
import awsLogo from "../../public/img/aws-logo.png.webp";
import firebaseLogo from "../../public/img/firebase.png.webp";
import graphqlLogo from "../../public/img/graphql-3.png.webp";
import laravelLogo from "../../public/img/laravelxx.png.webp";
import nodejsLogo from "../../public/img/nodexjsx.png.webp";
import heroImg from "../../public/img/swift-hero.png";
import swiftLogo from "../../public/img/swift-min.png.webp";
import woman from "../../public/img/woman-blue.webp";
import styles from "../../styles/Swift.module.scss";

const Swift = () => {
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };
  const paragraphVariants = {
    initial: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };
  return (
    <>
      <Head>
        <title>Native Swift iOS • Nxtya</title>
        <meta
          name="description"
          content="Nxtya Agence de développement mobile iOS native et cross-platform avec React Native, Flutter et aussi Swift"
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/native-swift-ios/"
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Nxtya agence de développement Native Swift iOS"
        />
        <meta
          property="og:description"
          content="Nxtya Agence de développement mobile iOS native et cross-platform avec React Native, Flutter et aussi Swift"
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/native-swift-ios/"
        />
        <meta
          name="twitter:title"
          content="Nxtya agence de développement Native Swift iOS"
        />
        <meta
          name="twitter:description"
          content="Nxtya Agence de développement mobile iOS native et cross-platform avec React Native, Flutter et aussi Swift"
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="3 minutes" />
      </Head>
      <main>
        <div className={`hero ${styles.hero}`}>
          <div className="container">
            <m.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, type: "spring" }}
              className="introduction"
            >
              <h1>
                Swift <br /> le langage de dev puissant et intuitif pour iOS,
                macOs et iPad OS.
              </h1>
              <Button size={"lg"} rightIcon={<Book></Book>}>
                <Link href="/portfolio">Notre portfolio</Link>
              </Button>
            </m.div>
            <m.div
              initial={{ opacity: 0, scale: 0.8, rotate: 90 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.5, type: "tween" }}
              className="heroImg"
            >
              <Image priority src={heroImg} alt="swift"></Image>
            </m.div>
          </div>
          <section className={styles.performance}>
            <div className="container">
              <div className="title">
                <span>PRIORITÉ PERFORMANCE</span>
                <h1>
                  En utilisant swift, la performance maximale est garantie à
                  100%.
                </h1>
              </div>
            </div>
          </section>
        </div>
        <section className={`container ${styles.architecture}`}>
          <m.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, type: "spring" }}
            className={styles.img}
          >
            <Image src={woman} fill alt="swift"></Image>
          </m.div>
          <m.div
            variants={containerVariants}
            initial="initial"
            whileInView="show"
            viewport={{ amount: "all" }}
            className={styles.insights}
          >
            <div className="title">
              <h1>Swift iOS mobile apps</h1>
            </div>
            <Accordion defaultIndex={[0]} allowToggle>
              <AccordionItem>
                {({ isExpanded }) => (
                  <m.div variants={paragraphVariants}>
                    <h2>
                      <AccordionButton>
                        {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                        <Box as="span" flex="1" textAlign="left">
                          Front-end: Swift
                        </Box>
                      </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                      Swift est un langage de programmation puissant et intuitif
                      pour iOS, iPadOS, macOS, tvOS et watchOS. L'écriture du
                      code Swift est interactive et amusante, la syntaxe est
                      concise mais expressive, et Swift inclut des
                      fonctionnalités modernes que les développeurs adorent. Le
                      code Swift est sûr de par sa conception et produit des
                      logiciels qui fonctionnent à la vitesse de l'éclair.
                    </AccordionPanel>
                  </m.div>
                )}
              </AccordionItem>

              <AccordionItem>
                {({ isExpanded }) => (
                  <m.div variants={paragraphVariants}>
                    <h2>
                      <AccordionButton>
                        {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                        <Box as="span" flex="1" textAlign="left">
                          Backend: Laravel/NodeJs
                        </Box>
                      </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                      Node.js est un environnement d'exécution JavaScript open
                      source, multiplateforme et dorsal qui fonctionne sur le
                      moteur V8 et exécute le code JavaScript en dehors d'un
                      navigateur web.
                    </AccordionPanel>
                  </m.div>
                )}
              </AccordionItem>

              <AccordionItem>
                {({ isExpanded }) => (
                  <m.div variants={paragraphVariants}>
                    <h2>
                      <AccordionButton>
                        {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                        <Box as="span" flex="1" textAlign="left">
                          Data & Media
                        </Box>
                      </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                      Amazon Web Services, Inc. est une filiale d'Amazon qui
                      fournit des plates-formes et des API d'informatique en
                      nuage à la demande à des particuliers, des entreprises et
                      des gouvernements, sur la base d'un paiement au compteur.
                      Ces services web d'informatique en nuage fournissent une
                      capacité de traitement informatique distribuée et des
                      outils logiciels via la ferme de serveurs AWS.
                    </AccordionPanel>
                  </m.div>
                )}
              </AccordionItem>
            </Accordion>
          </m.div>
        </section>
        <section className={` ${styles.stackIOS}`}>
          <div className="container">
            <h1>Notre Stack mobile iOS</h1>
            <div className={styles.stackWrapper}>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={swiftLogo} fill alt="swift"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={nodejsLogo} fill alt="node"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={graphqlLogo} fill alt="graphql"></Image>
                </div>
              </div>

              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={awsLogo} fill alt="aws"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={laravelLogo} fill alt="laravel"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={firebaseLogo} fill alt="firebase"></Image>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={`alt ${styles.contact}`}>
          <div className="container">
            <div className={styles.wrapper}>
              <div className="title alt">
                <span>PARLONS!</span>
                <h1>
                  Pensez-vous avoir besoin d'une application construite avec
                  Swift ?
                </h1>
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
export default Swift;
