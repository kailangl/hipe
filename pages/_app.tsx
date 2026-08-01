import type { AppProps } from "next/app";
import "../globals.css";
import Head from "next/head";

import { ThemeProvider } from "next-themes";
import Header from "@/components/header";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { SessionProvider } from "next-auth/react";

export default function MyApp({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  return (
    <SessionProvider session={session}>
      <ThemeProvider attribute="class">
        <Head>
          <link rel="shortcut icon" href="/logo.png" />
          <title>Hipe</title>
        </Head>
        <Header />
        <div className="mt-20">
          <Component {...pageProps} />
        </div>
      </ThemeProvider>
    </SessionProvider>
  );
}
