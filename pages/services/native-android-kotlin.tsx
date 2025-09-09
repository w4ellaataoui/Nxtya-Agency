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
import heroImg from "../../public/img/androi-kotlin.webp";
import awsLogo from "../../public/img/aws-logo.png.webp";
import graphqlLogo from "../../public/img/graphql-3.png.webp";
import kotlinLogo from "../../public/img/kotlin.png.webp";
import laravelLogo from "../../public/img/laravelxx.png.webp";
import nodejsLogo from "../../public/img/nodexjsx.png.webp";
import orangePhone from "../../public/img/orange-phone.webp";
import pythonLogo from "../../public/img/pythonn-min.png.webp";
import styles from "../../styles/Kotlin.module.scss";

const Kotlin = () => {
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
        duration: 1.5,
      },
    },
  };
  const paragraphVariantsA = {
    initial: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 },
  };
  const paragraphVariantsB = {
    initial: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };
  return (
    <>
      <Head>
        <title>Native Android Kotlin • Nxtya</title>
        <meta
          name="description"
          content="Nxtya Agence de développement mobile android native et cross-platform avec React Native, Flutter et aussi Kotlin"
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/native-android-kotlin/"
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Native Android Kotlin" />
        <meta
          property="og:description"
          content="Nxtya Agence de développement mobile android native et cross-platform avec React Native, Flutter et aussi Kotlin"
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/native-android-kotlin/"
        />
        <meta
          name="twitter:title"
          content="Nxtya agence de développement Native Kotlin Android"
        />
        <meta
          name="twitter:description"
          content="Nxtya Digital Agency: UX/UI design et développement Web Mobile, à Paris, Tunis et Monastir"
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
              <span>Nous créons</span>
              <h1>Des applications android native avec Kotlin</h1>
              <Button size={"lg"} rightIcon={<Book></Book>}>
                <Link href="/portfolio">portfolio</Link>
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
        </div>
        <section className={styles.useCase}>
          <m.div
            variants={containerVariants}
            initial="initial"
            whileInView="show"
            className="container"
          >
            <m.div variants={paragraphVariantsA} className="title">
              <span>CAS D'UTILISATION</span>
              <h1>
                Pourquoi utiliser Kotlin pour développer des applications
                Android?
              </h1>
            </m.div>
            <div className={styles.paragraphs}>
              <m.div variants={paragraphVariantsA}>
                <h2>Qu'est-ce que Kotlin ?</h2>
                <p>
                  Kotlin est un langage de programmation pour la JVM et Android
                  qui combine les caractéristiques de la programmation orientée
                  objet et de la programmation fonctionnelle, qui est pour un
                  usage général, statiquement typé pragmatique, et open-source.
                  Il se concentre principalement sur l’interopérabilité, la
                  sécurité, la clarté et le support des outils.
                </p>
              </m.div>

              <m.div variants={paragraphVariantsA}>
                <h2>Avantages</h2>
                <p>
                  Kotlin est plus concis que Java parce qu’il résout les
                  problèmes en moins de lignes de code. Il permet d’éviter les
                  erreurs de programmation courantes telles que la conception et
                  les plantages d’applications.
                </p>
              </m.div>
            </div>
          </m.div>
        </section>
        <section className={`container ${styles.architecture}`}>
          <m.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, type: "spring" }}
            className={styles.img}
          >
            <Image src={orangePhone} fill alt="kotlin"></Image>
          </m.div>
          <m.div
            variants={containerVariants}
            initial="initial"
            whileInView="show"
            viewport={{ amount: "all" }}
            className={styles.insights}
          >
            <m.div variants={paragraphVariantsB} className="title">
              <h1>Application mobile avec Kotlin</h1>
            </m.div>
            <Accordion defaultIndex={[0]} allowToggle>
              <AccordionItem>
                {({ isExpanded }) => (
                  <m.div variants={paragraphVariantsB}>
                    <h2>
                      <AccordionButton>
                        {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                        <Box as="span" flex="1" textAlign="left">
                          Qu'est-ce que Kotlin ?
                        </Box>
                      </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                      Kotlin est un langage de programmation pour la JVM et
                      Android qui combine les caractéristiques de la
                      programmation orientée objet et de la programmation
                      fonctionnelle, qui est pour un usage général, statiquement
                      typé pragmatique, et open-source. Il se concentre
                      principalement sur l’interopérabilité, la sécurité, la
                      clarté et le support des outils.
                    </AccordionPanel>
                  </m.div>
                )}
              </AccordionItem>

              <AccordionItem>
                {({ isExpanded }) => (
                  <m.div variants={paragraphVariantsB}>
                    <h2>
                      <AccordionButton>
                        {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                        <Box as="span" flex="1" textAlign="left">
                          Avantages
                        </Box>
                      </AccordionButton>
                    </h2>
                    <AccordionPanel pb={4}>
                      Kotlin est plus concis que Java parce qu’il résout les
                      problèmes en moins de lignes de code. Il permet d’éviter
                      les erreurs de programmation courantes telles que la
                      conception et les plantages d’applications.
                    </AccordionPanel>
                  </m.div>
                )}
              </AccordionItem>
            </Accordion>
          </m.div>
        </section>
        <section className={` ${styles.stackIOS}`}>
          <div className="container">
            <div className={styles.stackWrapper}>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={kotlinLogo} fill alt="swift"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={laravelLogo} fill alt="laravel"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={graphqlLogo} fill alt="graphql"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={nodejsLogo} fill alt="node"></Image>
                </div>
              </div>

              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={awsLogo} fill alt="aws"></Image>
                </div>
              </div>

              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={pythonLogo} fill alt="python"></Image>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={`alt ${styles.contact}`}>
          <div className="container">
            <div className={styles.wrapper}>
              <div className="title alt">
                {/* <span>PARLONS!</span> */}
                <h1>
                  Vous avez un projet ? <br /> Parlons-en.
                </h1>
              </div>
              <Button
                size={"lg"}
                variant="alt"
                rightIcon={<ArrowRight></ArrowRight>}
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Kotlin;
