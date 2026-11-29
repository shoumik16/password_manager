const User = require("../models/User");
const Vault = require("../models/Vault");

exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({
      role: "user"
    });

    const totalVaults = await Vault.countDocuments();

    res.json({
      totalUsers,
      totalVaults
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to load dashboard"
    });
  }
};


exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({
      role: "user"
    })
      .select("-passwordHash")
      .lean();

    res.json(users);

  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve users"
    });
  }
};


exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndDelete({
      _id: req.params.id,
      role: "user"
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await Vault.deleteOne({
      userId: user._id
    });

    res.json({
      message: "User and vault deleted"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to delete user"
    });
  }
};