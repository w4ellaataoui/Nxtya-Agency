import { m } from "framer-motion";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "@chakra-ui/react";
import ArrowRight from "../../components/svg/ArrowRight";
import Send from "../../components/svg/Send";
import afterEffectLogo from "../../public/img/after-min.png.webp";
import awsLogo from "../../public/img/aws-logo.png.webp";
import clickupLogo from "../../public/img/clickup-min.png.webp";
import discordLogo from "../../public/img/discord.png.webp";
import figmaLogo from "../../public/img/figmatest-minxx.png.webp";
import graphqlLogo from "../../public/img/graphql-3.png.webp";
import htmlLogo from "../../public/img/htmlxs-min.png.webp";
import jsLogo from "../../public/img/js-lang-3.png.webp";
import kotlinLogo from "../../public/img/kotlin.png.webp";
import mysqlLogo from "../../public/img/mysql-min.png.webp";
import nodejsLogo from "../../public/img/nodexjsx.png.webp";
import photoshopLogo from "../../public/img/photoshopx.png.webp";
import phpLogo from "../../public/img/php-lang.png.webp";
import pythonLogo from "../../public/img/pythonn-min.png.webp";
import reactLogo from "../../public/img/react-log.png.webp";
import heroImg from "../../public/img/regie-hero.png.webp";
import spotifyLogo from "../../public/img/spotiy-min.png.webp";
import swiftLogo from "../../public/img/swift-min.png.webp";
import unityLogo from "../../public/img/unity3d.png.webp";
import vsCodeLogo from "../../public/img/vs-codex.png.webp";
import cssLogo from "../../public/img/xsscc.png.webp";
import styles from "../../styles/Regie.module.scss";
const Regie = () => {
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
        <title>Développeurs et Designers en régie | Paris France</title>
        <meta
          name="description"
          content="Développeurs et Designers en régie: Nxtya vous aide à avoir une équipe de développeurs hautement qualifiée"
        />
        <link
          rel="canonical"
          href="https://nxtya.com/services/developpeurs-et-designers-en-regie/"
        />
        <meta property="og:type" content="article" />
        <meta
          property="og:title"
          content="Nxtya Développeurs et Designers en régie"
        />
        <meta
          property="og:description"
          content="Nxtya Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta
          property="og:url"
          content="https://nxtya.com/services/developpeurs-et-designers-en-regie/"
        />
        <meta
          name="twitter:title"
          content="Nxtya Développeurs et Designers en régie"
        />
        <meta
          name="twitter:description"
          content="Nxtya Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="6 minutes" />
      </Head>
      <main>
        <div className={`hero ${styles.hero}`}>
          <div className="container">
            <m.div
              variants={containerVariants}
              initial="initial"
              whileInView="show"
              className="introduction"
            >
              <m.h1 variants={paragraphVariants}>
                Développeurs & Designers en régie
              </m.h1>
              <m.p variants={paragraphVariants}>
                Si vous éprouvez un manque de compétences au sein de votre
                équipe ou de vos projets, nos services d’augmentation du
                personnel sont là pour vous aider. Avec un large éventail
                d’experts et de spécialistes de l’industrie, Nxtya peut vous
                aider à compléter vos équipes de projet, en fonction de vos
                besoins et exigences.
              </m.p>
              <m.div variants={paragraphVariants}>
                <Button size={"lg"} rightIcon={<Send></Send>}>
                  <Link href="/contact">Contactez-nous</Link>
                </Button>
              </m.div>
            </m.div>
            <m.div
              animate={{
                rotateZ: [0, 15, 25, 15, 0],
              }}
              transition={{
                duration: 2,
                ease: "linear",
                repeat: Infinity,
              }}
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
            viewport={{ amount: 0.3 }}
            className="container"
          >
            <m.div variants={paragraphVariants} className="title">
              <h1>Pourquoi choisir une prestation en régie ? </h1>
              <p>
                Nous contribuons à combler les lacunes dans votre équipe en
                apportant le liant manquant entre les différents acteurs projet.
                Nous répondons à des besoins internes très spécifiques. Nous
                veillons à ce que vos projets, objectifs et initiatives
                technologiques s’harmonisent avec vos besoins et exigences
                opérationnels.
              </p>
            </m.div>
            <div className={styles.paragraphs}>
              <m.div variants={paragraphVariants}>
                <h2>Flexibilité</h2>
                <p>
                  Le placement d’experts chez un client est beaucoup plus agile
                  qu’une prestation classique. La mission peut durer la journée
                  ou plusieurs années, sur une cadence de présence décidée en
                  fonction du projet. Il peut aussi évoluer et reprendre en
                  fonction de vos exigences et de votre organisation en interne.
                  Le gain de temps est réel car le consultant en régie vient
                  simplement intégrer votre équipe, sans bouleverser votre
                  manière de travailler.
                </p>
              </m.div>

              <m.div variants={paragraphVariants}>
                <h2>Coûts</h2>
                <p>
                  Au lieu de gaspiller du temps et de l’argent avec une équipe
                  interne, envisagez d’externaliser votre projet avec la régie
                  offshore ou nearshore. Dans le cas d’une prestation de régie,
                  vous êtes facturé selon le temps réellement consacré par le
                  consultant sur le projet.
                </p>
              </m.div>

              <m.div variants={paragraphVariants}>
                <h2>Disponibilité immédiate</h2>
                <p>
                  Trouver le bon profil s’avère consommer votre temps et vos
                  ressources. A travers Nxtya un développeur en régie adéquat
                  vient apporter son expertise à votre équipe en un rien de
                  temps étant donné notre vivier de professionnels. Ces derniers
                  auront, de plus, déjà passé des barrages de tests souvent très
                  précis et challengeants.
                </p>
              </m.div>
            </div>
          </m.div>
        </section>
        <section className={` ${styles.ourStack}`}>
          <div className="container">
            <div className={styles.sectionTitle}>
              <h1>
                Outils et technologies qui nous inspirent et que nous aimons
                utiliser
              </h1>
              <p>UX/UI design, développement & gestion des projets</p>
            </div>
            <div className={styles.stackWrapper}>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={vsCodeLogo} fill alt="vscode"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={reactLogo} fill alt="react"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={awsLogo} fill alt="aws"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={figmaLogo} fill alt="figma"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={photoshopLogo} fill alt="photoshop"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={kotlinLogo} fill alt="kotlin"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={mysqlLogo} fill alt="mysql"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={swiftLogo} fill alt="swift"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={graphqlLogo} fill alt="graphql"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={phpLogo} fill alt="php"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={jsLogo} fill alt="js"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={nodejsLogo} fill alt="node"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={unityLogo} fill alt="unity"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={discordLogo} fill alt="discord"></Image>
                </div>
              </div>

              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={pythonLogo} fill alt="python"></Image>
                </div>
              </div>

              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={afterEffectLogo} fill alt="after effect"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={htmlLogo} fill alt="html"></Image>
                </div>
              </div>

              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={cssLogo} fill alt="css"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={clickupLogo} fill alt="clickup"></Image>
                </div>
              </div>
              <div className={styles.stack}>
                <div className={styles.stackLogo}>
                  <Image src={spotifyLogo} fill alt="spotify"></Image>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={`alt ${styles.contact}`}>
          <div className="container">
            <div className={styles.wrapper}>
              <div className="title alt">
                <h1>Vous avez besoin d'un développeur/designer ?</h1>
              </div>
              <Button
                size={"lg"}
                //   variant="alt"
                rightIcon={<ArrowRight></ArrowRight>}
              >
                <Link href="/contact">Contact</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
export default Regie;
