const generateWorkout = (goal) => {
  if (goal === "muscle") {
    return {
      type: "Muscle Gain Split",
      days: [
        { day: "Day 1", focus: "Chest + Triceps" },
        { day: "Day 2", focus: "Back + Biceps" },
        { day: "Day 3", focus: "Legs + Shoulders" },
        { day: "Day 4", focus: "Chest + Triceps" },
        { day: "Day 5", focus: "Back + Biceps" },
        { day: "Day 6", focus: "Legs + Shoulders" },
        { day: "Day 7", focus: "Rest" }
      ]
    };
  }
   if (goal === "weight gain") {
    return {
      type: "Weight Gain (Bulking) Plan",
      days: [
        { day: "Day 1", focus: "Chest + Triceps (Heavy + Compound)" },
        { day: "Day 2", focus: "Back + Biceps (Heavy Rows & Pulls)" },
        { day: "Day 3", focus: "Legs (Squats + Deadlifts Focus)" },
        { day: "Day 4", focus: "Rest + Recovery (Important for growth)" },
        { day: "Day 5", focus: "Chest + Shoulders (Volume Training)" },
        { day: "Day 6", focus: "Back + Arms (Hypertrophy Focus)" },
        { day: "Day 7", focus: "Rest" }
      ],
    };
  }

  if (goal === "fatloss") {
    return {
      type: "Fat Loss Plan",
      days: [
        { day: "Day 1", focus: "HIIT + Abs" },
        { day: "Day 2", focus: "Cardio + Core" },
        { day: "Day 3", focus: "Full Body Circuit" },
        { day: "Day 4", focus: "HIIT + Abs" },
        { day: "Day 5", focus: "Cardio + Core" },
        { day: "Day 6", focus: "Full Body Circuit" },
        { day: "Day 7", focus: "Rest" }
      ]
    };
  }

  return {
    type: "Maintenance Plan",
    days: [
      { day: "Day 1", focus: "Full Body Workout" },
      { day: "Day 2", focus: "Light Cardio" },
      { day: "Day 3", focus: "Upper Body" },
      { day: "Day 4", focus: "Light Cardio + Yoga" },
      { day: "Day 5", focus: "Lower Body" },
      { day: "Day 6", focus: "Yoga + Meditation" },
      { day: "Day 7", focus: "Rest" },

    ]
  };
};

module.exports = generateWorkout;