

import sodium from "libsodium-wrappers-sumo";

// Initialize encryption
export async function initializeCrypto() {
  await sodium.ready;

  console.log("Libsodium initialized");
}


// Generate random salt
export async function generateSalt() {
  await sodium.ready;

  // Generate 16 random bytes
  const saltBytes = sodium.randombytes_buf(16);

  // Convert bytes to Base64
  const encodedSalt = sodium.to_base64(saltBytes);

  console.log("Salt generated successfully");

  return encodedSalt;
}


// Derive encryption key using Argon2id
export async function deriveKey(
  masterPassword,
  encodedSalt,
  params
) {
  await sodium.ready;

  // Decode Base64 salt
  const salt = sodium.from_base64(encodedSalt);

  if (salt.length !== 16) {
    throw new Error("Invalid salt length");
  }

  // Generate 32-byte encryption key
  const key = sodium.crypto_pwhash(
    32,
    masterPassword,
    salt,
    params.opslimit,
    params.memlimit,
    sodium.crypto_pwhash_ALG_ARGON2ID13
  );

  return key;
}


// Encrypt vault
export async function encryptVault(vaultData, key) {
  await sodium.ready;

  const nonce = sodium.randombytes_buf(
    sodium.crypto_aead_xchacha20poly1305_ietf_NPUBBYTES
  );

  const message = sodium.from_string(
    JSON.stringify(vaultData)
  );

  const encrypted =
    sodium.crypto_aead_xchacha20poly1305_ietf_encrypt(
      message,
      null,
      null,
      nonce,
      key
    );

  return {
    encryptedData: sodium.to_base64(encrypted),
    nonce: sodium.to_base64(nonce)
  };
}


// Decrypt vault
export async function decryptVault(
  encryptedData,
  encodedNonce,
  key
) {
  await sodium.ready;

  const ciphertext = sodium.from_base64(encryptedData);

  const nonce = sodium.from_base64(encodedNonce);

  const decrypted =
    sodium.crypto_aead_xchacha20poly1305_ietf_decrypt(
      null,
      ciphertext,
      null,
      nonce,
      key
    );

  return JSON.parse(
    sodium.to_string(decrypted)
  );
}
