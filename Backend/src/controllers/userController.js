import User from "../models/User.js";


export const getAllUsers = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const { search, country } = req.query;

    let filter = {};

    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ];
    }

   
   
    if (country) {
      filter.country = { $regex: country, $options: "i" };
    }


    const users = await User.find(filter).select("-password");

    res.json({
      count: users.length,
      users,
    });

  } catch (error) {
    console.error("Get Users Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};



export const getUserDetails = async (req, res) => {
  try {
    const userId = req.params.id;

    
    if (req.user.role !== "Admin" && req.user.id !== userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (error) {
    console.error("User Details Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
