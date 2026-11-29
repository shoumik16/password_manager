import sodium from "libsodium-wrappers";

async function testCrypto() {

  await sodium.ready;

  console.log("Libsodium initialized");

  console.log(
    "Salt length:",
    sodium.crypto_pwhash_SALTBYTES
  );

  console.log(
    "Key length:",
    sodium.crypto_aead_xchacha20poly1305_ietf_KEYBYTES
  );

  console.log(
    "Nonce length:",
    sodium.crypto_aead_xchacha20poly1305_ietf_NPUBBYTES
  );

  const salt = sodium.randombytes_buf(
    sodium.crypto_pwhash_SALTBYTES
  );

  console.log("Salt generated:", salt.length);
}

testCrypto();