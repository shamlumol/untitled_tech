"use client";

import { useCallback, useState } from "react";
import LoadingScreen from "./LoadingScreen";
import Navbar from "./Navbar";

export default function HomeHeaderWithLoader() {
  // Default FALSE so the Navbar logo is ALWAYS visible on SSR & repeat visits
  const [logoInFlight, setLogoInFlight] = useState(false);

  const handleLogoInFlightChange = useCallback((inFlight) => {
    setLogoInFlight(inFlight);
  }, []);

  return (
    <>
      <Navbar hideLogo={logoInFlight} />
      <LoadingScreen onLogoInFlightChange={handleLogoInFlightChange} />
    </>
  );
}
