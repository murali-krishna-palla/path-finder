const dashboardService = require("../services/dashboardService");

const getDashboard = async (req, res) => {
  try {

    const data = await dashboardService.getDashboard(req.userId);

    res.json({
      success: true,
      data,
      message: "Dashboard fetched successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getDashboard };