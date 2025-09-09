import { m } from "framer-motion";
import dynamic from "next/dynamic";
import Head from "next/head";
import Link from "next/link";
import Script from "next/script";
import React, { FormEvent, useEffect, useRef, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { Button } from "@chakra-ui/react";
import Book from "../components/svg/Book";
import styles from "../styles/Contact.module.scss";

const Map = dynamic(() => import("../components/Map"), {
  loading: () => <p>'chargement...'</p>,
  ssr: false,
});

type validationErrors = {
  name?: string;
  entreprise?: string;
  email?: string;
};
const Contact = () => {
  const [name, setName] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [budget, setBudget] = useState("<10k");
  const [details, setDetails] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const [recaptchaError, setrecaptchaError] = useState("");
  const [validationErrors, setValidationErrors] = useState({});
  const [result, setResult] = useState("");
  const [resultError, setResultError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const containerVariants = {
    show: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };
  const inputVariant = {
    initial: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setrecaptchaError("");
    setResultError("");
    setResult("");
    setValidationErrors({});
    let errors: validationErrors = {};
    if (!name) errors.name = "";
    if (!entreprise) errors.entreprise = "";
    if (!email) errors.email = "";
    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) return setIsSubmitting(false);

    try {
      //@ts-ignore
      let response = window.grecaptcha?.getResponse();
      if (!response) {
        setIsSubmitting(false);
        return setrecaptchaError(
          "veuillez vérifier que vous n'êtes pas un robot"
        );
      }
    } catch (error) {
      console.log(error);
      setIsSubmitting(false);
    }
    //submit the form
    const data = {
      name,
      entreprise,
      email,
      phone,
      subject,
      budget,
      details,
      access_key: process.env.CONTACT_FORM_ACCESS_KEY as string,
    };
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    })
      .then(async (response) => {
        setIsSubmitting(false);
        setName("");
        setEntreprise("");
        setEmail("");
        setPhone("");
        setSubject("");
        setBudget("<10k");
        setDetails("");
        try {
          //@ts-ignore
          window.grecaptcha.reset();
        } catch (error) {
          console.log(error);
          setIsSubmitting(false);
        }
        //when submission fails
        if (response.status !== 200)
          return setResultError("il ya eu un problème");
        //set success msg
        setResult(
          "Formulaire envoyé avec succès, Merci pour votre prise de contact"
        );
      })
      .catch((error) => {
        setResultError("il ya eu un problème");
        setIsSubmitting(false);
      });
  };
  useEffect(() => {
    setTimeout(() => {
      //to prevent map from blocking ui thread on page load
      setShowMap(true);
    }, 1000);
  }, []);

  return (
    <>
      <Head>
        <title>Contact Nxtya agence de développement web et mobile</title>{" "}
        <meta
          name="description"
          content="Nxtya contact agence de développement web et mobile et design, développement des Site web vitrine, Site E-commerce, des application mobile"
        />
        <link rel="canonical" href="https://nxtya.com/contact/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Contact Nxtya" />
        <meta
          property="og:description"
          content="Nxtya portfolio agence digital Agence de développement et UX UI Design web et mobile Native et cross-platform..."
        />
        <meta property="og:url" content="https://nxtya.com/contact/" />
        <meta name="twitter:title" content="Contact" />
        <meta
          name="twitter:description"
          content="Nxtya contact agence de développement web et mobile et design, développement des Site web vitrine, Site E-commerce, des application mobile"
        />
        <meta name="twitter:label1" content="Durée de lecture estimée" />
        <meta name="twitter:data1" content="12 minutes" />
      </Head>
      <Script async defer src="https://www.google.com/recaptcha/api.js" />

      <main>
        <div className={`${styles.wrapper}`}>
          <div className="container">
            <m.h1
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              className={styles.heading}
            >
              Contact
            </m.h1>
            <div className="spacer"></div>
            <div className={styles.twoColumns}>
              <div className={styles.cta}>
                <h2>
                  Parlez-nous <br /> de votre
                  <TypeAnimation
                    sequence={[" idée.", 1500, " besoin.", 1500]}
                    wrapper="span"
                    cursor={true}
                    repeat={Infinity}
                  />
                </h2>
                <p>
                  Remplissez ce <b>formulaire</b> ou envoyez-nous un e-mail avec
                  votre <b>demande</b>:
                </p>
                <Link href="mailto:contact@nxtya.com">contact@nxtya.com</Link>
                <span>Nos bureaux</span>
                <p>Tunis 17 Avenue de jugurtha-Mutuelle ville 1082</p>
                <span>Paris</span>
                <p>31 Rue Godot de Mauroy, 75009 Paris, France</p>
                <span>Monastir</span>
                <p>
                  Avenue Taieb El Mehiri Imm Abdelkader Sayadi 6ème étage 5000
                  Monastir
                </p>
              </div>
              <div className={styles.formWrapper}>
                <m.form
                  onSubmit={handleSubmit}
                  variants={containerVariants}
                  initial="initial"
                  whileInView="show"
                  ref={formRef}
                >
                  <m.div
                    variants={inputVariant}
                    className={styles.inputWrapper}
                  >
                    <label htmlFor="name">Name (*)</label>
                    <input
                      type="text"
                      placeholder="Nom"
                      name="name"
                      id="name"
                      className={
                        validationErrors.hasOwnProperty("name")
                          ? styles.error
                          : ""
                      }
                      onChange={(e) => setName(e.target.value)}
                      value={name}
                    />
                  </m.div>
                  <m.div
                    variants={inputVariant}
                    className={styles.inputWrapper}
                  >
                    <label htmlFor="entreprise">Entreprise (*)</label>
                    <input
                      type="text"
                      placeholder="Le nom de votre entreprise"
                      name="entreprise"
                      id="entreprise"
                      className={
                        validationErrors.hasOwnProperty("entreprise")
                          ? styles.error
                          : ""
                      }
                      onChange={(e) => setEntreprise(e.target.value)}
                      value={entreprise}
                    />
                  </m.div>
                  <m.div
                    variants={inputVariant}
                    className={styles.inputWrapper}
                  >
                    <label htmlFor="email">Email (*)</label>
                    <input
                      type="email"
                      placeholder="Email"
                      name="email"
                      id="email"
                      className={
                        validationErrors.hasOwnProperty("email")
                          ? styles.error
                          : ""
                      }
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                    />
                  </m.div>
                  <m.div
                    variants={inputVariant}
                    className={styles.inputWrapper}
                  >
                    <label htmlFor="phone">Téléphone</label>
                    <input
                      type="text"
                      placeholder="Numéro de téléphone"
                      name="phone"
                      id="phone"
                      onChange={(e) => setPhone(e.target.value)}
                      value={phone}
                    />
                  </m.div>
                  <m.div
                    variants={inputVariant}
                    className={styles.inputWrapper}
                  >
                    <label htmlFor="subject">Sujet</label>
                    <input
                      type="text"
                      placeholder="Choisissez un sujet"
                      name="subject"
                      id="subject"
                      onChange={(e) => setSubject(e.target.value)}
                      value={subject}
                    />
                  </m.div>
                  <m.div
                    variants={inputVariant}
                    className={styles.inputWrapper}
                  >
                    <label htmlFor="budget">Choisissez votre budget (EU)</label>
                    <select
                      className="safari_select"
                      name="budget"
                      id="budget"
                      placeholder="Choisissez votre budget (EU)"
                      onChange={(e) => setBudget(e.target.value)}
                      defaultValue={"<10k"}
                    >
                      <option value="<10k">Mois de 10K </option>
                      <option value="10k-20k">10K-20K </option>
                      <option value="20k>">Plus que 20K </option>
                      <option value="conseille">Veillez me conseiller </option>
                    </select>
                  </m.div>
                  <m.div
                    variants={inputVariant}
                    className={styles["inputWrapper--fullwidth"]}
                  >
                    <label htmlFor="details">Détails du projet</label>
                    <textarea
                      placeholder="Brève description du projet"
                      name="details"
                      id="details"
                      onChange={(e) => setDetails(e.target.value)}
                      value={details}
                    />
                  </m.div>
                  <m.div
                    variants={inputVariant}
                    style={{ width: "100%", marginBottom: "-40px" }}
                    className="g-recaptcha"
                    data-sitekey="6Ld0BCYkAAAAAN4zVoHXAO7OyXMqbVhXTfuUXnEQ"
                  ></m.div>
                  {recaptchaError && (
                    <p className={styles.errorMsg}>{recaptchaError} </p>
                  )}
                  <m.div variants={inputVariant}>
                    <Button
                      disabled={isSubmitting}
                      type="submit"
                      variant={"solid"}
                      size="lg"
                    >
                      Obtenir une offre
                    </Button>
                  </m.div>
                  {result && <p className={styles.result}>{result} </p>}
                  {resultError && (
                    <p className={styles.resultError}>{resultError} </p>
                  )}
                </m.form>
              </div>
            </div>
          </div>
          <div className="spacer"></div>
          <section className={styles.map}>{showMap && <Map></Map>}</section>
          <section className={`alt ${styles.portfolio}`}>
            <div className="container">
              <div className={styles.sectionWrapper}>
                <div className="title alt">
                  <h1>Nos projets</h1>
                </div>
                <Button size={"lg"} variant="alt" rightIcon={<Book></Book>}>
                  <Link href="/portfolio">Portfolio</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};
export default Contact;
