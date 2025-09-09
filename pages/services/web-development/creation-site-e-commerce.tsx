import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@chakra-ui/react";
import ArrowRight from "../../../components/svg/ArrowRight";
import Book from "../../../components/svg/Book";
import plusImg from "../../../public/img/Plus.png";
import heroImg from "../../../public/img/ecommerce-hero.webp";
import styles from "../../../styles/Ecommerce.module.scss";

const Ecommerce = () => {
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };
  const paragraphVariants = {
    initial: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 },
  };
  const [numberOfcollaborators, setNumberOfcollaborators] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const incrementRef = useRef(null);
  useEffect(() => {
    if (!incrementRef?.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsIntersecting(entry.isIntersecting)
    );
    observer.observe(incrementRef.current);

    //animating numbers incrementing

    const collaboratorsIntervalId = setInterval(() => {
      if (!isIntersecting || numberOfcollaborators === 55) return;

      setNumberOfcollaborators(numberOfcollaborators + 1);
    }, 20);

    return () => {
      clearInterval(collaboratorsIntervalId);
      observer.disconnect();
    };
  }, [numberOfcollaborators, incrementRef, isIntersecting]);
  return (
    <>
      <Head>
        <title>Création site e-commerce Paris | Boutique en ligne</title>
        <meta
          name="description"
          content="Vous voulez créer un site e-commerce ? Nxtya vous accompagner dans la réussite de votre projet de création de boutique en ligne"
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/web-development/creation-site-e-commerce/"
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Nxtya agence développement Création site E-commerce"
        />
        <meta
          property="og:description"
          content="Nxtya Agence de développement agence de développement site e-commerce responsive et des application mobile store ecommerce"
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/web-development/creation-site-e-commerce/"
        />
        <meta name="twitter:title" content="Création site E-commerce" />
        <meta
          name="twitter:description"
          content="Nxtya Agence de développement agence de développement site e-commerce responsive et des application mobile store ecommerce"
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="3 minutes" />
      </Head>
      <main>
        <section className={`hero ${styles.hero}`}>
          <div className="container">
            <div>
              <m.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{
                  duration: 1,
                  easings: ["easeOut"],
                }}
                className="introduction"
              >
                <h1>
                  Création site e-commerce WooCommerce ou Prestashop sur mesure.
                </h1>

                <p>
                  Nous sommes des experts en commerce électronique. Avec plus de
                  plusieurs années d&apos;expérience, nous concevons et
                  construisons des sites e-commerce réactifs, qui fonctionnent
                  de manière transparente sur les appareils mobiles, les
                  tablettes et les ordinateurs de bureau. Nos{" "}
                  <b>sites de vente en ligne</b> sont adaptés aux moteurs de
                  recherche, faciles à utiliser pour vos clients et faciles à
                  mettre à jour pour vous.
                </p>
              </m.div>

              <m.div
                className="heroImg"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  type: "spring",
                }}
              >
                <Image priority src={heroImg} fill alt="e-commerce"></Image>
              </m.div>
            </div>
            <m.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{
                duration: 1,
                easings: ["easeOut"],
              }}
              className={styles.fullWidth}
            >
              Il y a tellement de choses auxquelles il faut penser quand on
              envisage de vendre en ligne. Vous devez penser aux termes de
              recherche que les gens utiliseront sur les moteurs de recherche,
              et lorsque vous arrivez sur votre site web Woocommerce ou
              PrestaShop, ils devront trouver vos produits et leurs prix
              rapidement, et ils devront aussi être en mesure de réaliser leur
              achat rapidement et en toute sécurité. Nxtya est une agence web
              experte en commerce électronique et qui peut vous aider à vendre
              en ligne, qu&apos;il s&apos;agisse d&apos;ajouter de nouvelles
              fonctionnalités ou de créer un site nouveau Web e-commerce.
              <br />
              <m.span
                style={{ display: "block" }}
                initial={{ x: -40 }}
                whileInView={{ x: 0 }}
                transition={{
                  duration: 1,
                  easings: ["easeOut"],
                }}
              >
                <Button size={"lg"} rightIcon={<Book></Book>}>
                  <Link href="/portfolio">portfolio</Link>
                </Button>
              </m.span>
            </m.p>

            <div ref={incrementRef} className={styles.numberOfCollaborators}>
              <div className={styles.statTitle}>
                <span className={styles.number}>
                  {numberOfcollaborators}
                  <Image
                    className={styles.plus}
                    src={plusImg}
                    width={34}
                    height={34}
                    alt="+"
                  ></Image>
                </span>
              </div>
              <span className={styles.statName}>
                Développeurs et UX/UI Designers
              </span>
            </div>
          </div>
        </section>
        <section className={`container alt ${styles.conception}`}>
          <h1 className={styles.title}>Systèmes de paiement</h1>
          <p>
            Nos services complets dédiés pour les sites e-commerce sont répartis
            dans les domaines d&apos;action suivants et nous pouvons créer pour
            vous un plan détaillé qui englobe tout ou partie de ces techniques.
          </p>
          <m.div
            variants={containerVariants}
            initial="initial"
            whileInView="show"
            className={styles.paragraphsWrapper}
          >
            <m.div variants={paragraphVariants}>
              <h2>Systèmes de paiement</h2>
              <p>
                Les consommateurs modernes espèrent désormais des systèmes de
                paiement simples et directs pour leurs achats en ligne. Cela
                signifie que des intégrations harmonieuses avec les passerelles
                de paiement sont une partie essentielle du parcours du client.
                Nous avons une grande expérience dans ce domaine et pouvons vous
                assurer que vous éviterez les erreurs les plus courantes. Nous
                vous aiderons à créer une expérience utilisateur (UX) sans
                faille.
              </p>
            </m.div>

            <m.div variants={paragraphVariants}>
              <h2>Une approche à 360 degrés</h2>
              <p>
                Chez Nxtya, nous pouvons construire votre présence en ligne à
                partir de la base, avec une conception e-commerce intelligente,
                un contenu et un marketing intégrés dans la structure de votre
                site. Nous pouvons intégrer les conceptions, les textes et les
                actions de référencement existants ou partir d&apos; une page
                blanche. Nous nous laisserons guider par vos besoins et par le
                budget dont vous disposez.
              </p>
            </m.div>

            <m.div variants={paragraphVariants}>
              <h2>Conception web personnalisée</h2>
              <p>
                Nos concepteurs travailleront avec une gamme de logiciels et
                d&apos;applications pour créer un site e-commerce que vos
                clients trouveront agréable et facile à naviguer. La création
                d&apos;une plateforme numérique efficace, avec une image de
                marque et un contenu clairs, permettra à vos utilisateurs de se
                concentrer sur les produits et les services que vous proposez.
                Notre équipe peut vous aider à rafraîchir le travail de
                conception de votre entreprise existante ou à entreprendre un
                changement complet de marque si nécessaire.
              </p>
            </m.div>
          </m.div>
        </section>

        <section className={`container ${styles.forWho}`}>
          <h1>Un site e-commerce : pour qui ?</h1>
          <p>
            99 % des entreprises, organisations, associations caritatives et
            organisations à but non lucratif ont quelque chose à vendre en
            ligne.
          </p>
          <p>
            Vous n&apos;avez peut-être pas de produits physiques à mettre en
            vente dans une boutique en ligne, mais le commerce électronique ne
            se limite pas à des boutiques numériques.
          </p>
          <p>
            Les solutions de commerce électronique comprennent également des
            fonctionnalités de réservation, des téléchargements numériques, des
            services de streaming, de paiement à la séance et d&apos;abonnement,
            entre autres.
          </p>
          <p>
            Parlez à notre équipe expérimentée et compétente de la possibilité
            d&apos;ajouter le commerce électronique à votre site et de monétiser
            des secteurs inexploités de votre activité.
          </p>
        </section>
        <div className="spacer"></div>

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
export default Ecommerce;
