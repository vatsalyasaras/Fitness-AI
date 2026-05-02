const generateDiet = (weight, height, goal) => {
  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);

  let calories = weight * 30;

  if (goal === "muscle") 
    calories += 300;
  if (goal === "fatloss") 
    calories -= 400;

  return {
    bmi,
    calories,
    meals: [
      "Breakfast: Oats + Milk",
      "Lunch: Rice + Chicken + Veggies",
      "Snack: Fruits + Nuts",
      "Dinner: Roti + Paneer/Chicken"
    ]
  };
};

module.exports = generateDiet;