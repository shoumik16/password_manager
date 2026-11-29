import { useState } from "react";

import {
  encryptVault
} from "../utils/encryption";

import {
  saveVault
} from "../services/api";

export default function Dashboard(
  {
  encryptionKey,
  initialVault,
  vaultMetadata
}
) {

  const [vaultData, setVaultData] =
    useState(initialVault);

  const [website, setWebsite] = useState("");

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  // Add a new password
 const handleAddPassword = async (e) => {

  e.preventDefault();

  try {

    // Step 1: Create new password entry
    const newEntry = {
      id: crypto.randomUUID(),
      website,
      username,
      password
    };

    // Step 2: Update existing vault
    const updatedVault = {
      ...vaultData,
      passwords: [
        ...vaultData.passwords,
        newEntry
      ]
    };

    // Step 3: Encrypt complete updated vault
    const encrypted = await encryptVault(
      updatedVault,
      encryptionKey
    );

    // Step 4: Save encrypted vault
    await saveVault({

      // Original salt remains unchanged
      salt: vaultMetadata.salt,

      // New nonce for this encryption
      nonce: encrypted.nonce,

      // New encrypted data
      encryptedData: encrypted.encryptedData,

      // Original KDF settings
      kdfParams: vaultMetadata.kdfParams,

      version: vaultMetadata.version

    });

    // Step 5: Update React screen
    setVaultData(updatedVault);

    setWebsite("");
    setUsername("");
    setPassword("");

    setMessage("Password saved successfully");

  } catch (error) {

    setMessage("Unable to save password"+ error.message);

  }
};

  return (
    <div>

      <h2>My Password Vault</h2>

      <h3>Add Password</h3>

      <form onSubmit={handleAddPassword}>

        <input
          placeholder="Website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          required
        />

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Website password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          Save Password
        </button>

      </form>

      <p>{message}</p>

      <h3>Saved Passwords</h3>

      {vaultData.passwords.map((item) => (
        <div key={item.id}>

          <h4>{item.website}</h4>

          <p>Username: {item.username}</p>

          <p>Password: {item.password}</p>

        </div>
      ))}

    </div>
  );
}