import React from "react";
import { HomePage, PrivacyPage, TermsPage } from "./pages.jsx";
import { useSiteInteractions } from "./useSiteInteractions.js";

export default function App() {
  useSiteInteractions();

  const page = window.location.pathname.split("/").pop();

  if (page === "politica-de-privacidade.html") {
    return <PrivacyPage />;
  }

  if (page === "termos-de-uso.html") {
    return <TermsPage />;
  }

  return <HomePage />;
}
