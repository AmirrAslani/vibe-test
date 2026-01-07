import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { CookiesProvider } from "react-cookie";
import MainLayout from "@/layouts/mainLayout/MainLayout";

export default function App({ Component, pageProps }: AppProps) {
  
  const getLayout = (page: React.ReactNode) => {

    return (
      <>
        <MainLayout>
          {page}
        </MainLayout>
      </>
    );
  };

  return (
    <CookiesProvider
      defaultSetOptions={{
        path: "/",
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      }}
    >
      {getLayout(<Component {...pageProps} />)}
    </CookiesProvider>
  );
}