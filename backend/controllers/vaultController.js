const Vault = require("../models/Vault");

// GET VAULT
exports.getVault = async (req, res) => {
  try {
    const vault = await Vault.findOne({
      userId: req.user.id
    }).lean();

    if (!vault) {
      return res.status(404).json({
        message: "Vault not created"
      });
    }

    res.json({
      salt: vault.salt,
      nonce: vault.nonce,
      encryptedData: vault.encryptedData,
      kdfAlgorithm: vault.kdfAlgorithm,
      kdfParams: vault.kdfParams,
      encryptionAlgorithm: vault.encryptionAlgorithm,
      version: vault.version
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve vault"
    });
  }
};


// CREATE OR UPDATE VAULT
exports.saveVault = async (req, res) => {
  console.log("Saving vault for user:", req.user.id);
  try {
    const {
      salt,
      nonce,
      encryptedData,
      kdfParams,
      version
    } = req.body;

    if (
      !salt ||
      !nonce ||
      !encryptedData ||
      !kdfParams
    ) {
      return res.status(400).json({
        message: "Missing vault information"
      });
    }

    const vault = await Vault.findOneAndUpdate(
      {
        userId: req.user.id
      },
      {
        $set: {
          salt,
          nonce,
          encryptedData,
          kdfAlgorithm: "Argon2id",
          kdfParams,
          encryptionAlgorithm: "XChaCha20-Poly1305",
          version: version || 1
        }
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.json({
      message: "Vault saved successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to save vault"
    });
  }
};