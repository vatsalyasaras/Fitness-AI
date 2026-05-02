const generateProgress = (weight, goal) => {
  let currentWeight = weight;

  let strength = 20;
  let stamina = 20;
  let muscle = 20;

  let timeline = [];

  for (let i = 1; i <= 12; i++) {

    // 🔥 Progress slows over time (plateau effect)
    const factor = 1 - i * 0.04; // decreasing growth

    let weightChange = 0;

    if (goal === "weight gain") {
      weightChange = 0.5 * factor;
      muscle += 2 * factor;
      strength += 1.5 * factor;
      stamina += 0.5 * factor;
    }

    if (goal === "muscle") {
      weightChange = 0.25 * factor;
      muscle += 2.2 * factor;
      strength += 2 * factor;
      stamina += 1 * factor;
    }

    if (goal === "fatloss") {
      weightChange = -0.6 * factor;
      stamina += 2 * factor;
      strength += 1 * factor;
      muscle += 0.5 * factor;
    }

    if (goal === "maintenance") {
      weightChange = 0;
      strength += 1 * factor;
      stamina += 1 * factor;
      muscle += 0.5 * factor;
    }

    currentWeight += weightChange;

    timeline.push({
      week: `Week ${i}`,
      weight: Number(currentWeight.toFixed(2)),
      strength: Number(strength.toFixed(1)),
      stamina: Number(stamina.toFixed(1)),
      muscle: Number(muscle.toFixed(1))
    });
  }

  return {
    startWeight: weight,
    targetWeight: Number(currentWeight.toFixed(2)),
    timeline
  };
};

module.exports = generateProgress;