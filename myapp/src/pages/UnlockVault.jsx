
import { useState } from "react";

import {
  deriveKey,
  decryptVault
} from "../utils/encryption";

import { getVault } from "../services/api";

import Dashboard from "./Dashboard";


export default function UnlockVault() {

  const [masterPassword, setMasterPassword] =
    useState("");

  const [encryptionKey, setEncryptionKey] =
    useState(null);

  const [vaultData, setVaultData] =
    useState(null);

  const [vaultMetadata, setVaultMetadata] =
    useState(null);

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleUnlock = async (e) => {

    e.preventDefault();

    let key = null;

    setMessage("");

    setLoading(true);

    try {

      // Retrieve encrypted vault
      const vault = await getVault();


      // Derive encryption key
      key = await deriveKey(
        masterPassword,
        vault.salt,
        vault.kdfParams
      );


      // Decrypt vault
      const decrypted = await decryptVault(
        vault.encryptedData,
        vault.nonce,
        key
      );


      // Keep key in memory
      setEncryptionKey(key);

      // Prevent finally from clearing the key
      key = null;


      // Keep decrypted vault in memory
      setVaultData(decrypted);


      // Store vault metadata
      setVaultMetadata(vault);


      // Clear password
      setMasterPassword("");

      setMessage("");

    } catch (error) {

      console.error("Vault unlock error:", error);

      if (error.response?.status === 404) {

        setMessage(
          "Vault not found. Please create your vault first."
        );

      } else {

        setMessage(
          "Incorrect master password or unable to decrypt vault."
        );

      }

    } finally {

      if (key) {
        key.fill(0);
      }

      setLoading(false);

    }

  };


  // Show dashboard after successful unlock
  if (
    encryptionKey &&
    vaultData &&
    vaultMetadata
  ) {

    return (

      <Dashboard
        encryptionKey={encryptionKey}
        initialVault={vaultData}
        vaultMetadata={vaultMetadata}
      />

    );

  }


  return (

    <div>

      <h2>Unlock Your Vault</h2>

      <form onSubmit={handleUnlock}>

        <input
          type="password"
          placeholder="Enter master password"
          value={masterPassword}
          onChange={(e) =>
            setMasterPassword(e.target.value)
          }
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading ? "Unlocking..." : "Unlock"}
        </button>

      </form>

      <p>{message}</p>

    </div>

  );

}
