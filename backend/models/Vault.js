

const mongoose = require("mongoose");

const vaultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    salt: {
      type: String,
      required: true
    },

    nonce: {
      type: String,
      required: true
    },

    encryptedData: {
      type: String,
      required: true
    },

    kdfAlgorithm: {
      type: String,
      default: "Argon2id"
    },

    kdfParams: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },

    encryptionAlgorithm: {
      type: String,
      default: "XChaCha20-Poly1305"
    },

    version: {
      type: Number,
      default: 1
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Vault", vaultSchema);
