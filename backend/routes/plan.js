const router = require("express").Router();
const generateWorkout = require("../utils/workout");
const generateDiet = require("../utils/diet");
const generateProgress = require("../utils/progressPredictor");
const Plan = require("../model/Plan");
const auth = require("../middleware/auth");

// GENERATE + SAVE PLAN
router.post("/generate", auth, async (req, res) => {
  try {
    const { goal, weight, height } = req.body;
    const userId = req.user.id;

    const workout = generateWorkout(goal);
    const diet = generateDiet(weight, height, goal);
    const progress = generateProgress(weight, goal);

    const savedPlan = await Plan.create({
      userId,
      workout,
      diet,
      progress
    });

    res.json({
      success: true,
      workout,
      diet,
      progress,
      planId: savedPlan._id
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET USER PLANS
router.get("/myplans", auth, async (req, res) => {
  try {
    const plans = await Plan.find({ userId: req.user.id });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;