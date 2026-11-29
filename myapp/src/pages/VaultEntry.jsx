

import { useEffect, useState } from "react";

import { getVault } from "../services/api";

import SetupVault from "./SetupVault";
import UnlockVault from "./UnlockVault";

export default function VaultEntry() {

  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);

  useEffect(() => {

    let mounted = true;

    const checkVault = async () => {

      setStatus("loading");

      try {

        const vault = await getVault();

        console.log("Vault exists:", vault);

        if (mounted) {
          setStatus("existing");
        }

      } catch (error) {

        console.log(
          "Vault status:",
          error.response?.status
        );

        if (!mounted) return;

        if (error.response?.status === 404) {
          setStatus("new");
        } else {
          setStatus("error");
        }

      }

    };

    checkVault();

    return () => {
      mounted = false;
    };

  }, [retry]);


  if (status === "loading") {
    return <h2>Checking your vault...</h2>;
  }


  if (status === "new") {
    return (
      <SetupVault
        onCreated={() => setStatus("existing")}
      />
    );
  }


  if (status === "existing") {
    return <UnlockVault />;
  }


  return (
    <div>
      <h2>Unable to access your vault</h2>

      <button onClick={() => setRetry(r => r + 1)}>
        Try Again
      </button>
    </div>
  );

}
