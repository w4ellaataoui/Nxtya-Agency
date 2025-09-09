import { Asset, Entry } from "contentful";
import { m } from "framer-motion";
import dynamic from "next/dynamic";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ReactSimplyCarousel from "react-simply-carousel";
import { TypeAnimation } from "react-type-animation";
import {
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  useColorMode,
} from "@chakra-ui/react";
import Architecture from "../components/svg/Architecture";
import Book from "../components/svg/Book";
import ColorSwatch from "../components/svg/ColorSwatch";
import Desktop from "../components/svg/Desktop";
import DirectRight from "../components/svg/DirecetRight";
import Minus from "../components/svg/Minus";
import Pencil from "../components/svg/Pencil";
import Preloader from "../components/svg/Preloader";
import Plus from "../components/svg/Pus";
import Search from "../components/svg/Search";
import client from "../helpers/contentfulClient";
import calendarImg from "../public/img/Calendar.png";
import clockImg from "../public/img/Clock.png";
import computerImg from "../public/img/Computer.png";
import basketImg from "../public/img/Empty-Basket .png";
import plusImg from "../public/img/Plus.png";
import portfolioImg from "../public/img/Portfolio-image.png";
import arrowLeft from "../public/img/arrow-left.png";
import arrowRight from "../public/img/arrow-right.png";
import attachmentImg from "../public/img/attachement.png";
import coinImg from "../public/img/coin.png";
import exchangeImg from "../public/img/exchange.png";
import groupImg from "../public/img/group.png";
import heroImg from "../public/img/homeCover.webp";
import ideaImg from "../public/img/idea.png";
import phoneImg from "../public/img/phone.png";
import searchImg from "../public/img/search.png";
import styles from "../styles/Home.module.scss";

const Map = dynamic(() => import("../components/Map"), {
  loading: () => <p>'chargement...'</p>,
  ssr: false,
});

type Partner = {
  id: string;
  image: Asset;
};
export default function Home({ partners }: { partners: Partner[] }) {
  const { colorMode } = useColorMode();
  const [loading, setLoading] = useState(true);

  const [instagramPosts, setInstagramPosts] = useState<any>(null);
  const [showMap, setShowMap] = useState(false);
  const [activePartnerSlideIndex, setActivePartnerSlideIndex] = useState(0);
  const [activePostSlideIndex, setActivePostSlideIndex] = useState(0);
  const statsRef = useRef(null);
  const percentageRef = useRef<HTMLElement>(null);
  //for number incrementing animation
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [numberOfcollaborators, setNumberOfcollaborators] = useState(0);
  const [numberOfProjects, setNumberOfProjects] = useState(0);
  useEffect(() => {
    const fetchInstaPosts = async () => {
      try {
        const url = `https://graph.instagram.com/me/media?fields=id,caption,media_url,timestamp,media_type,permalink&access_token=${process.env.INSTAGRAM_KEY}`;
        const data = await fetch(url);
        const feed = await data.json();
        setInstagramPosts(feed.data);
      } catch (error) {
        setInstagramPosts(null);
      }
    };
    if (!instagramPosts) fetchInstaPosts();

    //animating numbers incrementing
    if (!statsRef?.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setIsIntersecting(entry.isIntersecting)
    );
    observer.observe(statsRef.current);

    const collaboratorsIntervalId = setInterval(() => {
      if (!isIntersecting || numberOfcollaborators === 55) return;

      setNumberOfcollaborators(numberOfcollaborators + 1);
    }, 20);
    const projectsIntervalId = setInterval(() => {
      if (!isIntersecting || numberOfProjects === 93) return;

      setNumberOfProjects(numberOfProjects + 1);
    }, 20);
    //to prevent map from blocking ui thread on page load
    setTimeout(() => {
      setShowMap(true);
    }, 1000);
    //hide preloadder
    setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => {
      clearInterval(collaboratorsIntervalId);
      clearInterval(projectsIntervalId);
      observer.disconnect();
    };
  }, [numberOfcollaborators, numberOfProjects, statsRef, isIntersecting]);
  return (
    <>
      <Head>
        <title>
          Nxtya • Agence de développement et UX/UI Design web et mobile
        </title>
        <meta
          name="description"
          content="Nxtya Agence de développement et design UX/U web, mobile Native et cross-platform, Siteweb vitrine et Ecommerce, Paris, Tunis et Monastir"
        />
        <link rel="canonical" href="https://nxtya.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Nxtya digital agency" />
        <meta
          property="og:description"
          content="Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta property="og:url" content="https://nxtya.com/" />
        <meta name="twitter:title" content="Nxtya digital agency" />
        <meta
          name="twitter:description"
          content="Agence de développement web et mobile Native et cross-platform, design et développement des Site web vitrine, Site E-commerce..."
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="16 minutes" />
      </Head>
      <div id="preloader" className={loading ? "" : "hidden"}>
        <Preloader></Preloader>
      </div>
      <main>
        <div className={styles.colorfulBg}>
          <section className={`container  ${styles.heroSection} `}>
            <m.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                easings: ["easeOut"],
                delay: 1.5,
              }}
              className={styles.heroImg}
            >
              <Image
                priority
                src={heroImg}
                fill
                sizes="(max-width: 1300px) 620px"
                alt="hero-img"
              ></Image>
            </m.div>

            <div className={styles.introduction}>
              <h1>
                Agence <br /> Développement <br /> Web, Mobile <br /> et UX/UI
                design <br />
                <TypeAnimation
                  sequence={[
                    "Offshore",
                    1000,
                    "Nearshore",
                    1000,
                    "Paris",
                    1000,
                    "Tunis",
                  ]}
                  wrapper="span"
                  cursor={true}
                  repeat={Infinity}
                />
              </h1>
              <p className={styles.expertise}>
                Nous réalisons des&nbsp;
                <Link href="/services/services/creation-application-mobile">
                  solutions
                </Link>
                &nbsp;Mobile,&nbsp;
                <Link href="/services/web-development/creation-site-internet-vitrine">
                  Site web vitrine
                </Link>
                ,&nbsp;
                <Link href="/services/web-development/creation-site-e-commerce">
                  Site E-commerce
                </Link>
                , Solution ERP & CRM
              </p>
              <m.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 1,
                  easings: ["easeOut"],
                  delay: 1.5,
                }}
              >
                <Link href="/services">
                  <Button size={"lg"} rightIcon={<ColorSwatch></ColorSwatch>}>
                    Nos Services
                  </Button>
                </Link>
              </m.div>
            </div>
          </section>
        </div>
        {/* services */}
        <section className={`alt ${styles.services}`}>
          <div className={`container ${styles.wrapper}`}>
            <div className={`${styles.resume} `}>
              <span> CE QUE NOUS FAISONS</span>

              <h1>
                En ère digitale, nous adoptons l&apos;approche mobile first
              </h1>
              <p>
                Vous avez une <b>idée </b>, parfait vous avez déjà franchi la
                première <b> étape,</b> laissez notre <b>équipe</b> maintenant
                vous <b>accompagner</b> pour le <b>grand</b> saut.
              </p>
            </div>
            <div className={styles.servicesList}>
              <div className={styles.service}>
                <i className={`${styles.icon}`}>
                  <Search></Search>
                </i>
                <span>UX Research</span>
                <p>
                  Observation, recherche et tests pour comprendre, évaluer et
                  améliorer l&apos;expérience utilisateur d'une application
                  mobile/web.
                </p>
              </div>
              <div className={styles.service}>
                <i className={`${styles.icon} ${styles.pencil}`}>
                  <Pencil></Pencil>
                </i>
                <span>UX/UI Design</span>
                <p>
                  création des interfaces utilisateur basés sur les résultat de
                  nos recherches UX ainçi que les style moderne de nos jours
                </p>
              </div>
              <div className={styles.service}>
                <i className={`${styles.icon} `}>
                  <Architecture></Architecture>
                </i>
                <span>Architecture données et dev backend</span>
                <p>
                  Développement et conception backend sur des framework solid:
                  Laravel, django..., ainsi que la création des architectures
                  données sur AWS services
                </p>
              </div>
              <div className={styles.service}>
                <i className={`${styles.icon} `}>
                  <Desktop></Desktop>
                </i>
                <span>Développement Front-end</span>
                <p>
                  Des experts en Développement Front-end : React, React native,
                  +10 librairies des animations, Modélisation 3D... pour un
                  produit 'pixel-perfect'
                </p>
              </div>
            </div>
          </div>
        </section>
        {/*  other services*/}
        <section className={`container ${styles.servicesExtra}`}>
          <h1>
            Notre agence web Paris vous accompagne dans vos projets web et
            mobile
          </h1>
          <div className={styles.list}>
            <div className={styles.item}>
              <Link href="/services/ux-ui-design">
                <div className={styles.iconWrapper}>
                  <Image src={searchImg} alt="ui-ux"></Image>
                </div>
                <span>UX/UI Design</span>
              </Link>
            </div>
            <div className={styles.item}>
              <Link href="/services/web-development/creation-site-internet-vitrine">
                <div className={styles.iconWrapper}>
                  <Image src={ideaImg} alt="site-vitrine"></Image>
                </div>
                <span>
                  Création <br /> site vitrine
                </span>
              </Link>
            </div>
            <div className={styles.item}>
              <Link href="/services/web-development/creation-site-e-commerce">
                <div className={styles.iconWrapper}>
                  <Image src={basketImg} alt="site-e-commerce"></Image>
                </div>
                <span>
                  Création <br /> site E-commerce
                </span>
              </Link>
            </div>
            <div className={styles.item}>
              <Link href="/services/creation-application-mobile">
                <div className={styles.iconWrapper}>
                  <Image src={phoneImg} alt="application-mobile"></Image>
                </div>
                <span>
                  Création <br /> application mobile
                </span>
              </Link>
            </div>
            <div className={styles.item}>
              <Link href="/services/developpeurs-et-designers-en-regie">
                <div className={styles.iconWrapper}>
                  <Image src={groupImg} alt="dev-en-régie"></Image>
                </div>
                <span>
                  Développeurs et <br /> Designers en régie
                </span>
              </Link>
            </div>
            <div className={styles.item}>
              <Link href="/services/developpement-blockchain">
                <div className={styles.iconWrapper}>
                  <Image
                    src={attachmentImg}
                    alt="intégration-blockchain"
                  ></Image>
                </div>
                <span>
                  Intégration <br /> Blockchain
                </span>
              </Link>
            </div>
          </div>
        </section>
        {/* partners */}
        <section className={` container ${styles.partners}`}>
          <h1>Ils nous ont fait confiance</h1>
          <ReactSimplyCarousel
            activeSlideIndex={activePartnerSlideIndex}
            onRequestChange={setActivePartnerSlideIndex}
            autoplay
            autoplayDelay={1000}
            itemsToShow={4}
            itemsToScroll={1}
            containerProps={{
              className: styles.partnersCarousel,
              style: {
                width: "100%",
                justifyContent: "center",
                position: "relative",
                zIndex: 5,
              },
            }}
            forwardBtnProps={{
              className: "carouselBtn",
              style: {
                position: "absolute",
                right: "-15px",
                zIndex: 5,
                alignSelf: "center",
                background: "transparent",
                border: "none",
                borderRadius: "50%",
                color: "#292D32",
                cursor: "pointer",
                fontSize: "3.5rem",
                height: 35,
                lineHeight: 1,
                textAlign: "center",
                width: 35,
              },
              children: <Image src={arrowRight} alt=">"></Image>,
            }}
            backwardBtnProps={{
              //here you can also pass className, or any other button element attributes
              style: {
                position: "absolute",
                left: 0,
                zIndex: 5,
                alignSelf: "center",
                background: "transparent",
                border: "none",
                borderRadius: "50%",
                color: "#292D32",
                cursor: "pointer",
                fontSize: "3.5rem",
                height: 35,
                lineHeight: 1,
                textAlign: "center",
                width: 35,
              },
              children: <Image src={arrowLeft} alt="<"></Image>,
            }}
            responsiveProps={[
              {
                itemsToShow: 4,
                itemsToScroll: 1,
                maxWidth: 1440,
                minWidth: 1025,
              },
              {
                itemsToShow: 3,
                itemsToScroll: 1,
                maxWidth: 1024,
              },
              {
                itemsToShow: 1,
                itemsToScroll: 1,
                maxWidth: 768,
              },
            ]}
            innerProps={{
              style: {},
            }}
            speed={600}
            easing="ease-in-out"
            hideNavIfAllVisible={false}
          >
            {partners.map((partner) => (
              <div className={styles.partnerWrapper} key={partner.id}>
                <Image
                  src={`https:${partner.image.fields.file.url}`}
                  fill
                  sizes="(max-width: 1300px) 320px"
                  alt="partner-img"
                ></Image>
              </div>
            ))}
          </ReactSimplyCarousel>
        </section>
        {/* regie */}
        <section className={`${styles.regie}`}>
          <div className={` container `}>
            <div className={styles.title}>
              <span>Régie</span>
              <h1>
                Pourquoi choisir un développeur <br /> en régie?
              </h1>
            </div>
            <div className={styles.advantages}>
              <div className={styles.advantage}>
                <Image
                  width={60}
                  height={60}
                  src={exchangeImg}
                  alt="flexibilité"
                ></Image>
                <span> Flexibilité</span>
                <p>
                  Un projet débute selon vos besoins et s&apos;arrête quand vous
                  le désirez. Ainsi, il peut durer quelques mois, ou un an. Il
                  peut aussi évoluer et reprendre en fonction de vos exigences
                  et de votre organisation en interne.
                </p>
              </div>
              <div className={styles.advantage}>
                <Image
                  width={60}
                  height={60}
                  src={coinImg}
                  alt="flexibilité"
                ></Image>

                <span> Coûts</span>
                <p>
                  Au lieu de perdre du temps et de l'argent avec une équipe
                  interne, envisagez d'externaliser votre projet de conception
                  Web avec la régie en off ou Near-Shore. Nous accordons de la
                  valeur à divers aspects et des tâches plus transverses comme
                  le processus de projet, la com...
                </p>
              </div>

              <div className={styles.advantage}>
                <Image
                  width={60}
                  height={60}
                  src={clockImg}
                  alt="disponibilité"
                ></Image>

                <span> Disponibilité immédiate</span>
                <p>
                  Trouver le bon profil s&apos;avére êtTandis qu&apos;un
                  processus d&apos;engagement peut consommer votre temps et vos
                  ressources afin de recruter le bon profil. Le développeur en
                  régie adéquat intégrera votre équipe en un rien de temps étant
                  donné notre vivier de professionnels.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* portfolio */}
        <section className={styles.portfolio}>
          <div className="container">
            <div className={styles.title}>
              <span>Portfolio</span>
              <h1>
                Nos projets <br /> récents.
              </h1>
              <Link href="/portfolio">
                <Button size={"lg"} rightIcon={<Book></Book>}>
                  Voir les projets
                </Button>
              </Link>
            </div>
            <m.div
              className={styles.img}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                easings: ["easeOut"],
              }}
            >
              <Image
                src={portfolioImg}
                fill
                sizes="(max-width: 1300px) 630px"
                alt="portfolio"
              ></Image>
            </m.div>
          </div>
        </section>
        {/* capacities */}
        <section className={`alt ${styles.capacities}`}>
          <div className="container">
            <div className={`${styles.title}`}>
              <span>CAPACITÉS</span>
              <h1>
                Nous nous <br /> concentrons sur <br /> l'expérience utilisateur
                <br /> mobile et web.
              </h1>
              <div className={styles.animatedProgress}>
                <m.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "99%" }}
                  viewport={{ once: true }}
                  onUpdate={(value) => {
                    const width: string = value.width as string;
                    const progress = Number(width.slice(0, -1)).toFixed(0);
                    if (percentageRef.current)
                      percentageRef.current.textContent = `${progress}%`;
                  }}
                  transition={{ type: "tween", duration: 2, ease: "easeOut" }}
                >
                  <span data-progress="99">
                    <div className={styles.progressTooltip}>
                      <span ref={percentageRef}></span>
                    </div>
                  </span>
                </m.span>
              </div>
            </div>
            <div className={styles.details}>
              <Accordion defaultIndex={[0]} allowToggle>
                <AccordionItem>
                  {({ isExpanded }) => (
                    <>
                      <h2>
                        <AccordionButton>
                          {isExpanded ? <Minus></Minus> : <Plus></Plus>}
                          <Box as="span" flex="1" textAlign="left">
                            Application mobile et site web sur mesure
                          </Box>
                        </AccordionButton>
                      </h2>
                      <AccordionPanel pb={4}>
                        Nous veillerons à ce que votre
                        <b>application mobile </b>
                        et votre site web soient visibles, accessibles et
                        <b> puissants.</b>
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
                            Motion Graphics & Animations
                          </Box>
                        </AccordionButton>
                      </h2>
                      <AccordionPanel pb={4}>
                        Conception <b>graphique</b> moderne et créative &
                        production <b>vidéo</b> de haute <b>qualité</b>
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
                            User Experience
                          </Box>
                        </AccordionButton>
                      </h2>
                      <AccordionPanel pb={4}>
                        Nous nous efforçons de créer une relation
                        <b>harmonieuse</b> entre nos produits et les
                        utilisateurs <b>ciblés.</b>
                      </AccordionPanel>
                    </>
                  )}
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
        <section className={`container ${styles.stats}`}>
          <div ref={statsRef}>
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
              <Image
                src={computerImg}
                width={128}
                height={128}
                alt="devs"
              ></Image>
            </div>

            <span className={styles.statName}>
              Designers <br /> et développeurs
            </span>
            <p className={styles.details}>
              Notre <b>équipe</b> est <b>soigneusement</b> choisie. Composée
              d&apos;experts, d&apos;<b>ingénieurs</b> et de <b>techniciens</b>,
              pour offrir une excellente <b>expérience</b> de service à nos
              <b> clients</b> dès la première phase du projet.
            </p>
          </div>
          <div>
            <div className={styles.statTitle}>
              <p className={styles.number}>
                {numberOfProjects}
                <Image
                  className={styles.plus}
                  src={plusImg}
                  width={34}
                  height={34}
                  alt="+"
                ></Image>
              </p>
              <Image
                src={calendarImg}
                width={128}
                height={128}
                alt="projects"
              ></Image>
            </div>
            <span className={styles.statName}>
              Projets
              <br />
              réalisés
            </span>
            <p className={styles.details}>
              Le premier métier d&apos;une <b>agence</b> de developpement web et
              mobile est d&apos;accompagner ses clients dans le MÛRISSEMENT de
              l&apos;idée c&apos;est notre atout
            </p>
          </div>
        </section>
        {instagramPosts?.length > 0 && (
          <section className={`container ${styles.life}`}>
            <h1>#life_at_nxtya</h1>
            <ReactSimplyCarousel
              activeSlideIndex={activePostSlideIndex}
              onRequestChange={setActivePostSlideIndex}
              autoplay
              autoplayDelay={1000}
              itemsToShow={4}
              itemsToScroll={1}
              containerProps={{
                className: styles.postsCarousel,
                style: {
                  width: "100%",
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 5,
                },
              }}
              forwardBtnProps={{
                show: false,
              }}
              backwardBtnProps={{
                show: false,
              }}
              dotsNav={{
                show: true,
                containerProps: {
                  style: {
                    padding: "20px 0 ",
                    display: "flex",
                    gap: "10px",
                  },
                },
                itemBtnProps: {
                  className: "dotBtn",
                  style: {
                    height: 12,
                    width: 12,
                    borderRadius: "50%",
                    border: 0,
                    background: `${
                      colorMode == "light" ? "#D7D7D7" : "#ffffff"
                    }`,
                    opacity: 0.25,
                  },
                },
                activeItemBtnProps: {
                  style: {
                    height: 12,
                    width: 20,
                    borderRadius: "10px",
                    border: 0,
                    background: "var(--text)",
                  },
                },
              }}
              responsiveProps={[
                {
                  itemsToShow: 4,
                  itemsToScroll: 1,
                  maxWidth: 1440,
                  minWidth: 1025,
                },
                {
                  itemsToShow: 3,
                  itemsToScroll: 1,
                  maxWidth: 1024,
                },
                {
                  itemsToShow: 1,
                  itemsToScroll: 1,
                  maxWidth: 768,
                },
              ]}
              speed={600}
              easing="ease-in-out"
              hideNavIfAllVisible={false}
            >
              {instagramPosts.map((post: any) => (
                <div className={styles.instaPostWrapper} key={post.id}>
                  <Link href={post.permalink} target="_blank">
                    <img
                      src={
                        post.media_type === "VIDEO"
                          ? post.thumbnail_url
                          : post.media_url
                      }
                      loading="lazy"
                      // sizes="(max-width: 1300px) 330px"
                      alt={"insta-post"}
                    ></img>
                  </Link>
                </div>
              ))}
            </ReactSimplyCarousel>
          </section>
        )}
        <section className={`alt ${styles.careers}`}>
          <div className="container">
            <div className="title--medium alt">
              <span>CARRIÈRES</span>
              <h1>
                Rejoignez notre équipe <br /> et réveillez votre carrière.
              </h1>
            </div>
            <div className={styles.CTA}>
              <p>
                Nous sommes une équipe de <b>créatifs</b> qui
                <b> s&apos;enthousiasment </b>
                pour les <b>idées</b> uniques et qui aident les
                <b>entreprises</b> de la fin-tech à créer une <b>identité</b>
                étonnante en concevant des <b>UI/UX</b> de premier ordre.
              </p>

              <Link href="mailto:work@nxtya.com">
                <Button
                  size={"lg"}
                  variant="outline"
                  rightIcon={<DirectRight></DirectRight>}
                >
                  Rejoignez-nous
                </Button>
              </Link>
            </div>
          </div>
        </section>
        <section className={styles.map}>{showMap && <Map></Map>}</section>
      </main>
    </>
  );
}
export async function getStaticProps() {
  const partnersResponse = await client.getEntries({ content_type: "partner" });
  return {
    props: {
      partners: partnersResponse.items.map((item: Entry<any>) => ({
        ...item.fields,
        id: item.sys.id,
      })),
    },
  };
}
