import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "@chakra-ui/react";
import ArrowRight from "../../components/svg/ArrowRight";
import heroImg from "../../public/img/web-hero.webp";
import styles from "../../styles/AppMobile.module.scss";

const AppMobile = () => {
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
        <title>Création application mobile Paris</title>
        <meta
          name="description"
          content="Nxtya, votre meilleur allié pour la création d’application mobile, adressez-vous à Nxtya, une agence de développement d'applications mobiles à Paris"
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/creation-application-mobile/"
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Création application mobile" />
        <meta
          property="og:description"
          content="Nxtya Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/creation-application-mobile/"
        />
        <meta name="twitter:title" content="Création application mobile" />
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
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ type: "spring" }}
              className={` introduction`}
            >
              <h1>
                Nxtya, votre meilleur allié pour la création d&apos;application
                mobile
              </h1>
              <p>
                Vous envisagez de créer une application mobile ? Adressez-vous à
                Nxtya, une agence de développement d&apos;applications mobiles à
                Paris qui se distingue par ses créations centrées sur le client
                en vous plaçant au cœur du processus, afin de créer une
                expérience utilisateur exceptionnelle. Notre équipe de
                concepteurs UI/UX intuitifs et de développeurs
                d&apos;applications mobiles passionnés mettent vos idées à
                l&apos;échelle pour la création d&apos;une application
                irréprochable.
              </p>
            </m.div>
            <m.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ type: "spring" }}
              className="heroImg"
            >
              <Image priority src={heroImg} fill alt="design"></Image>
            </m.div>
          </div>
          <m.div
            variants={containerVariants}
            initial="initial"
            whileInView="show"
            className={`container ${styles.twoColumns}`}
          >
            <div>
              <m.div variants={paragraphVariants} className={styles.paragraph}>
                <h2>Solutions applications mobiles</h2>
                <p>
                  Conduisez votre entreprise avec succès et faites-la évoluer
                  vers de nouveaux horizons grâce à nos services création
                  applications mobiles.
                </p>
                <p>
                  Les meilleures applications mobiles peuvent être définies par
                  le style de l&apos;interface utilisateur (UI) et la façon dont
                  elles offrent une expérience utilisateur (UX). Nous combinons
                  le meilleur des deux pour offrir les meilleures solutions
                  mobiles qui répondent aux besoins de votre entreprise.
                </p>
                <p>
                  Transformez vos idées en réalité grâce à notre expertise de
                  premier ordre pour iPhone, IPad et Android. Notre équipe de
                  développeurs d&apos;applications mobiles s&apos;efforce
                  d&apos;affiner vos besoins avec une solution personnalisée.
                </p>
                <p>
                  Nous sommes experts dans la création de solutions
                  d&apos;applications mobiles pour notre base de clients
                  dynamiques en fournissant le produit final le plus efficace.
                  Notre engagement à respecter des délais de livraison stricts
                  et à fournir des services rentables fera des prodiges pour
                  votre entreprise.
                </p>
              </m.div>
              <m.div variants={paragraphVariants} className={styles.paragraph}>
                <h2>Ce que nous offrons</h2>
                <p>
                  Nos services création applications mobiles couvrent toutes les
                  plateformes mobiles et offrent des solutions fonctionnelles.
                  Nous développons des applications mobiles évolutives et
                  robustes pour nos clients.
                </p>
              </m.div>
            </div>
            <div>
              <m.div variants={paragraphVariants} className={styles.paragraph}>
                <h2>Création d'applications Android</h2>
                <p>
                  Le nombre d&apos;utilisateurs d&apos;Android augmente
                  régulièrement, tout comme le besoin d&apos;applications
                  Android. Notre équipe de professionnels passionnés
                  s&apos;engage à fournir des applications Android de qualité
                  pour les smartphones et les tablettes. Nous transformons vos
                  idées en une application Android personnalisée et numérisée
                  que vos utilisateurs auront plaisir à utiliser.
                </p>
              </m.div>

              <m.div variants={paragraphVariants} className={styles.paragraph}>
                <h2>Création d'applications iOS</h2>
                <p>
                  Nous développons des applications iPhone qui répondent aux
                  besoins des utilisateurs ainsi qu&apos;aux exigences de votre
                  entreprise. Les ios épurés offrent une plateforme unique à vos
                  utilisateurs. Notre équipe applique les derniers outils et
                  technologies pour créer des applications iPhone de qualité
                  supérieure et selon les normes en vigueur.
                </p>
              </m.div>

              <m.div variants={paragraphVariants} className={styles.paragraph}>
                <h2>Développement d'applications multiplate-formes</h2>
                <p>
                  Nous créons des applications mobiles qui fonctionnent sur
                  n&apos;importe quel appareil et système d&apos;exploitation en
                  fonction des besoins de votre entreprise. Les applications
                  multiplate-formes vous aident à obtenir de meilleurs résultats
                  en vous permettant d&apos;atteindre un public plus large.
                </p>
              </m.div>
            </div>
          </m.div>
        </section>
        <section className={styles.whyUs}>
          <div className="container">
            <h1>
              Pourquoi choisir Nxtya comme partenaire pour le développement de
              vos applications mobiles ?
            </h1>
            <p>
              En tant qu’agence de création web/mobile, Nxtya comprend que les
              produits doivent être livrés en temps voulu et offrir une
              excellente expérience utilisateur.
            </p>
            <div className="spacer"></div>
            <m.div
              variants={containerVariants}
              initial="initial"
              whileInView="show"
              className={styles.cardsWrapper}
            >
              <m.div variants={paragraphVariants} className={styles.card}>
                <h2>Méthodologie de développement Agile</h2>
                <p>
                  Nous suivons la méthodologie de développement Agile pour
                  faciliter la sortie rapide des produits avec un code stable et
                  performant.
                </p>
              </m.div>

              <m.div variants={paragraphVariants} className={styles.card}>
                <h2>Déploiement sans boguee</h2>
                <p>
                  Nos professionnels utilisent une combinaison de tests manuels
                  et automatiques pour s’assurer que l’application est mise en
                  ligne sans bogue.
                </p>
              </m.div>

              <m.div variants={paragraphVariants} className={styles.card}>
                <h2>Rapport prix/qualité</h2>
                <p>
                  Les services de qualité et les prix abordables ne sont
                  peut-être pas proposés ensemble ailleurs. Mais, pour Nxtya,
                  c’est l’un de ses principaux atouts.
                </p>
              </m.div>
            </m.div>
          </div>
        </section>
        <section className={styles.developers}>
          <div className="container">
            <div className="title" style={{ marginBottom: "40px" }}>
              <h1>Développeurs natifs experts</h1>
            </div>
            <p>
              Vous souhaitez nous faire part de votre projet mobile ? Contactez
              -nous par téléphone au
              <Link href="tel:0963661689"> 09 63 66 16 89</Link> ou via le
              <Link href="/contact"> formulaire de contact en ligne</Link>.
              Notre équipe vous prendra en charge immédiatement.
            </p>
            <p>
              Vos applications seront créées par des développeurs d’applications
              iOS/Android qualifiés, expérimentés et passionnés qui considèrent
              leur travail comme une œuvre d’art.
            </p>
            <div className="spacer"></div>
            <div className={`${styles.contactUs}`}>
              <div className="title">
                <h1>Discutons.</h1>
              </div>
              <Button size={"lg"} rightIcon={<ArrowRight></ArrowRight>}>
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default AppMobile;
