import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@chakra-ui/react";
import ArrowRight from "../../../components/svg/ArrowRight";
import Book from "../../../components/svg/Book";
import plusImg from "../../../public/img/Plus.png";
import awsLogo from "../../../public/img/aws-logo.png.webp";
import blueCard from "../../../public/img/blue-card.webp";
import graphqlLogo from "../../../public/img/graphql-3.png.webp";
import htmlLogo from "../../../public/img/htmlxs-min.png.webp";
import jsLogo from "../../../public/img/js-lang-3.png.webp";
import laptop from "../../../public/img/laptop.webp";
import laravelLogo from "../../../public/img/laravelxx.png.webp";
import mysqlLogo from "../../../public/img/mysql-min.png.webp";
import nodeLogo from "../../../public/img/nodexjsx.png.webp";
import paperBox from "../../../public/img/paper-box.webp";
import phpLogo from "../../../public/img/php-lang.png.webp";
import purpleScreen from "../../../public/img/pink-screen.webp";
import pythonLogo from "../../../public/img/pythonn-min.png.webp";
import railsLogo from "../../../public/img/railsxx.png.webp";
import reactLogo from "../../../public/img/react-log.png.webp";
import heroImg from "../../../public/img/web-hero.webp";
import cssLogo from "../../../public/img/xsscc.png.webp";
import styles from "../../../styles/WebDevelopment.module.scss";

const WebDevelopment = () => {
  const statsSectionRef = useRef(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const [numberOfcollaborators, setNumberOfcollaborators] = useState(0);
  const [numberOfTechnologies, setnumberOfTechnologies] = useState(0);
  const containerVariants = {
    initial: {},
    show: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };
  const itemVariants = {
    initial: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };
  useEffect(() => {
    if (!statsSectionRef?.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsIntersecting(entry.isIntersecting)
    );
    observer.observe(statsSectionRef.current);

    //animating numbers incrementing

    const collaboratorsIntervalId = setInterval(() => {
      if (!isIntersecting || numberOfcollaborators === 55) return;

      setNumberOfcollaborators(numberOfcollaborators + 1);
    }, 20);
    const projectsIntervalId = setInterval(() => {
      if (!isIntersecting || numberOfTechnologies === 20) return;

      setnumberOfTechnologies(numberOfTechnologies + 1);
    }, 20);
    return () => {
      clearInterval(collaboratorsIntervalId);
      clearInterval(projectsIntervalId);
      observer.disconnect();
    };
  }, [
    numberOfcollaborators,
    numberOfTechnologies,
    statsSectionRef,
    isIntersecting,
  ]);
  return (
    <>
      <Head>
        <title>Agence Développement Web Paris</title>
        <meta
          name="description"
          content="Nxtya est agence de développement web et mobile à Paris vous accompagne dans la réalisation de vos projets: Site vitrine, Site E-commerce..."
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/web-development"
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Développement web" />
        <meta
          property="og:description"
          content="Nxtya Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/web-development"
        />
        <meta
          name="twitter:title"
          content="Nxtya spécialisés dans le Développement web"
        />
        <meta
          name="twitter:description"
          content="Nxtya Digital Agency: UX/UI design et développement Web Mobile, à Paris, Tunis et Monastir"
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="4 minutes" />
      </Head>
      <main>
        <section className={`hero ${styles.hero}`}>
          <div className="container">
            <m.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "tween", duration: 1.5, ease: "easeOut" }}
              style={{ height: "100%" }}
              className="introduction"
            >
              <span>
                <b>Nous</b> créons des
              </span>
              <h1>
                Sites et des apps web, en mettant l'accent sur l'utilisateur.
              </h1>

              <Button size={"lg"} rightIcon={<Book></Book>}>
                <Link href="/portfolio">Notre portfolio</Link>
              </Button>
            </m.div>

            <div className="heroImg">
              <m.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "tween", duration: 1.5, ease: "easeOut" }}
                style={{ height: "100%" }}
              >
                <Image priority={true} src={heroImg} fill alt="design"></Image>
              </m.div>
            </div>
          </div>
          <div className={`container ${styles.stats}`} ref={statsSectionRef}>
            <div>
              <div className={styles.statTitle}>
                <p className={styles.number}>
                  {numberOfcollaborators}
                  <Image
                    className={styles.plus}
                    src={plusImg}
                    width={34}
                    height={34}
                    alt="+"
                  ></Image>
                </p>
              </div>

              <span className={styles.statName}>
                Designers <br /> développeurs et Architectes
              </span>
            </div>
            <div>
              <div className={styles.statTitle}>
                <p className={styles.number}>
                  {numberOfTechnologies}
                  <Image
                    className={styles.plus}
                    src={plusImg}
                    width={34}
                    height={34}
                    alt="+"
                  ></Image>
                </p>
              </div>
              <span className={styles.statName}>
                Projets
                <br />
                réalisés
              </span>
            </div>
          </div>
        </section>
        <section className={styles.mission}>
          <div className="container">
            <div className="title--medium">
              <m.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-20px" }}
                transition={{
                  type: "tween",
                  duration: 1.5,
                  ease: "easeOut",
                }}
              >
                <h1>
                  Nous réunissons <br /> les technologies web modernes <br />
                  pour créer d'étonnants sites web <br /> personnalisés pour
                  votre marque.
                </h1>
              </m.div>
            </div>

            <section className={styles.twoColumns}>
              <m.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ type: "tween", duration: 1, ease: "easeOut" }}
              >
                <div className={styles.purpleScreen}>
                  <Image src={purpleScreen} fill alt="screen"></Image>
                </div>
              </m.div>
              <m.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "tween",
                  duration: 0.5,
                  ease: "easeOut",
                }}
              >
                <div className={styles.text}>
                  <h1>
                    Création site <br /> et application web
                  </h1>
                  <p>
                    Nous sommes des experts dans l&apos;écriture d&apos;un code
                    propre, organisé et évolutif
                  </p>
                </div>
              </m.div>
            </section>
          </div>
        </section>

        <section className={styles.mythodology}>
          <div className="container">
            <div className="title">
              <h1>Notre démarche</h1>
            </div>
            <m.div
              variants={containerVariants}
              initial="initial"
              whileInView="show"
            >
              <div className={styles.cardList}>
                <m.div className={styles.card} variants={itemVariants}>
                  <div className={styles.img}>
                    <Image src={blueCard} fill alt="card"></Image>
                  </div>
                  <h1>
                    Structuration du projet <br /> et base de données
                  </h1>
                  <p>
                    Catégoriser et regrouper les fonctionalités dans une logique
                    attendue par les internautes. Un site <b>web</b> doit être
                    conçu selon une architecture cohérente.
                  </p>
                </m.div>

                <m.div className={styles.card} variants={itemVariants}>
                  <div className={styles.img}>
                    <Image src={paperBox} fill alt="box"></Image>
                  </div>
                  <h1>
                    Développement <br /> front-end et backend
                  </h1>
                  <p>
                    Front: les éléments directement visibles par
                    l&apos;utilisateur & Back : Désigner la logique qui se
                    produit à l&apos;arrière de l&apos;application.
                  </p>
                </m.div>

                <m.div className={styles.card} variants={itemVariants}>
                  <div className={styles.img}>
                    <Image src={laptop} fill alt="laptop"></Image>
                  </div>
                  <h1>
                    Production, Test <br /> et mise en ligne
                  </h1>
                  <p>
                    Test, mise en ligne et suivi du projet, ainsi que la mise a
                    jour technique régulièrement pour assurer: la sécurité,
                    l&apos;évolutivité et la performance.
                  </p>
                </m.div>
              </div>
            </m.div>

            <div className="spacer"></div>
            <div className="title">
              <h1>Notre Stack</h1>
            </div>

            <div className={styles.stackWrapper}>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={reactLogo} fill alt="react"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={nodeLogo} fill alt="node"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={awsLogo} fill alt="aws"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={mysqlLogo} fill alt="mysql"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={phpLogo} fill alt="php"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={graphqlLogo} fill alt="graphql"></Image>
                </div>
              </div>
            </div>
            <div className={styles.stackWrapper}>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={pythonLogo} fill alt="python"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={jsLogo} fill alt="javascript"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={cssLogo} fill alt="css"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={htmlLogo} fill alt="html"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={laravelLogo} fill alt="laravel"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={railsLogo} fill alt="rails"></Image>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={`container `}>
          <div className={`${styles.contactUs}`}>
            <div className="title">
              <h1>Discutons.</h1>
            </div>
            <Button size={"lg"} rightIcon={<ArrowRight></ArrowRight>}>
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </section>
        <div className="spacer"></div>
      </main>
    </>
  );
};
export default WebDevelopment;
