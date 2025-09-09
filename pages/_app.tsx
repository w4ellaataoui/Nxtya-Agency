import "../styles/globals.scss";

import { LazyMotion, domAnimation } from "framer-motion";
import type { AppProps } from "next/app";
import React from "react";
import ChakraWrapper from "../components/ChakraWrapper";
import Layout from "../components/Layout";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <ChakraWrapper cookies={pageProps.cookies}>
        <LazyMotion features={domAnimation}>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </LazyMotion>
      </ChakraWrapper>
    </>
  );
}
