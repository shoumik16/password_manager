
import { useState } from "react";

import {
  generateSalt,
  deriveKey,
  encryptVault
} from "../utils/encryption";
import * as API from "../services/api";

console.log("AVAILABLE API FUNCTIONS:", Object.keys(API));
//import { saveVault } from "../services/api";


const KDF_PARAMS = {
  opslimit: 2,
  memlimit: 67108864
};


export default function SetupVault({ onCreated }) {

  const [masterPassword, setMasterPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);


  const handleCreateVault = async (e) => {

    e.preventDefault();

    setMessage("");

    let key = null;

    try {

      // Check passwords
      if (masterPassword !== confirmPassword) {

        setMessage("Passwords do not match");

        return;
      }


      // Check password length
      if (masterPassword.length < 3) {

        setMessage("Use at least 3 characters");

        return;
      }


      setLoading(true);


      // Generate random salt
      const salt = await generateSalt();


      // Derive encryption key
      key = await deriveKey(
        masterPassword,
        salt,
        KDF_PARAMS
      );


      // Create empty vault
      const vaultData = {
        passwords: []
      };


      // Encrypt vault
      const encrypted = await encryptVault(
        vaultData,
        key
      );


      // Save encrypted vault
      await API.saveVault({

        salt,

        nonce: encrypted.nonce,

        encryptedData: encrypted.encryptedData,

        kdfParams: KDF_PARAMS,

        version: 1

      });


      // Clear passwords
      setMasterPassword("");

      setConfirmPassword("");


      // Notify VaultEntry
      if (onCreated) {

        onCreated();

      } else {

        setMessage("Your password vault has been created!");

      }

    } catch (error) {

      console.error("Vault creation error:", error);

      setMessage(
        error.response?.data?.message ||
        "Vault creation failed"
      );

    } finally {

      // Clear temporary encryption key
      if (key) {
        key.fill(0);
      }

      setLoading(false);

    }

  };


  return (

    <div>

      <h2>Create Your Password Vault</h2>

      <form onSubmit={handleCreateVault}>

        <input
          type="password"
          placeholder="Create master password"
          value={masterPassword}
          onChange={(e) =>
            setMasterPassword(e.target.value)
          }
          required
          minLength={3}
        />

        <input
          type="password"
          placeholder="Confirm master password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Creating Vault..."
            : "Create Vault"}
        </button>

      </form>

      <p>{message}</p>

    </div>

  );

}
