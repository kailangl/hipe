import type { AppProps } from "next/app";
import "../globals.css";
import Head from "next/head";

import { ThemeProvider } from "next-themes";
import Header from "@/components/header";
import { SessionProvider } from "next-auth/react";

export default function MyApp({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  return (
    <>
      <Head>
        <title>Hipe</title>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </Head>
      <SessionProvider session={session}>
        <ThemeProvider attribute="class">
          <Header />
          <div className="mt-20">
            <Component {...pageProps} />
          </div>
        </ThemeProvider>
      </SessionProvider>
    </>
  );
}
