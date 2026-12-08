// Meal plan data — transcribed from "7-Day Vegetarian Portfolio Meal Plan".
// Calories are estimates (±10–15%). Edit this file to change the plan.
// Ingredient format: [name, quantity, calories] or [name, quantity, calories, flag]
//   calories = rough estimate for that ingredient (shown with "Show ingredient calories")
//   flag "cook"  = needs cooking (🔥)
//   flag "toast" = dry toast on a pan or in the toaster, no oil or spread (🍞)
window.MEAL_PLAN = {
  title: "7-Day Vegetarian Portfolio Plan",
  rules: ["No oil", "No dairy", "No paneer", "No sugar"],
  methods: "Steamed, water-sautéed, dry-roasted or baked. Brown rice swapped to quinoa.",
  note:
    "With no oil and no sterol spread, the 2 g/day plant-sterol target is not met by food alone. Talk to your doctor about a supplement or fortified option.",
  days: [
    {
      day: 1,
      total: 1485,
      meals: {
        breakfast: {
          name: "Oatmeal Bowl",
          cal: 427,
          ingredients: [
            ["Rolled oats", "1/2 cup", 150, "cook"],
            ["Soy milk", "1 cup", 100],
            ["Flaxseed", "1 tbsp", 37],
            ["Berries", "1/2 cup", 35],
            ["Almonds", "15", 105],
          ],
        },
        lunch: {
          name: "Chickpea & Barley Bowl",
          cal: 426,
          ingredients: [
            ["Barley (cooked)", "1 cup", 195, "cook"],
            ["Chickpeas", "3/4 cup", 200, "cook"],
            ["Cucumber", "1/2 cup diced", 8],
            ["Tomato", "1 small", 16],
            ["Fresh herbs", "2 tbsp", 2],
            ["Lemon dressing (no oil)", "juice of 1/2 lemon", 5],
          ],
        },
        snack: {
          name: "Edamame & Apple",
          cal: 267,
          ingredients: [
            ["Steamed edamame", "1 cup", 190],
            ["Apple", "1 small", 77],
          ],
        },
        dinner: {
          name: "Tofu & Eggplant",
          cal: 365,
          method: "Water-sautéed",
          ingredients: [
            ["Tofu", "5 oz", 205, "cook"],
            ["Eggplant", "1.5 cups cubed", 30, "cook"],
            ["Garlic", "2 cloves", 9, "cook"],
            ["Low-sodium soy sauce", "1 tbsp", 10],
            ["Quinoa (cooked)", "1/2 cup", 111, "cook"],
          ],
        },
      },
    },
    {
      day: 2,
      total: 1299,
      meals: {
        breakfast: {
          name: "Soy Yogurt Parfait",
          cal: 425,
          ingredients: [
            ["Soy yogurt", "1 cup", 150],
            ["Chia seeds", "1 tbsp", 60],
            ["Strawberries", "1/2 cup", 25],
            ["Walnuts", "1/4 cup", 190],
          ],
        },
        lunch: {
          name: "Lentil Soup & Toast",
          cal: 330,
          ingredients: [
            ["Brown lentil & vegetable soup", "1.5 cups", 250, "cook"],
            ["Sprouted whole-grain toast (no spread)", "1 slice", 80, "toast"],
          ],
        },
        snack: {
          name: "Orange & Pistachios",
          cal: 122,
          ingredients: [
            ["Orange", "1 medium", 62],
            ["Pistachios", "15", 60],
          ],
        },
        dinner: {
          name: "Black Bean & Okra Skillet",
          cal: 422,
          ingredients: [
            ["Black beans", "1 cup", 227, "cook"],
            ["Okra", "1 cup", 35, "cook"],
            ["Tomato", "1 medium", 22, "cook"],
            ["Cumin", "1 tsp", 8],
            ["Whole-wheat tortilla", "1", 130, "toast"],
          ],
        },
      },
    },
    {
      day: 3,
      total: 1486,
      meals: {
        breakfast: {
          name: "Tofu Scramble",
          cal: 318,
          ingredients: [
            ["Tofu", "5 oz", 205, "cook"],
            ["Turmeric", "1/2 tsp", 4],
            ["Spinach", "2 cups raw", 14, "cook"],
            ["Red bell pepper or zucchini (diced)", "1/2 cup", 15, "cook"],
            ["Whole-grain toast (no spread)", "1 slice", 80, "toast"],
          ],
        },
        lunch: {
          name: "Almond Butter Wrap",
          cal: 513,
          ingredients: [
            ["Whole-grain wrap", "1", 130, "toast"],
            ["Almond butter", "2 tbsp", 195],
            ["Banana", "1", 105],
            ["Hemp seeds", "1 tbsp", 55],
            ["Baby carrots", "8", 28],
          ],
        },
        snack: {
          name: "Roasted Chickpeas & Pear",
          cal: 230,
          ingredients: [
            ["Roasted chickpeas", "1/2 cup", 130],
            ["Pear", "1", 100],
          ],
        },
        dinner: {
          name: "Tempeh & Broccoli",
          cal: 425,
          method: "Baked / dry-roasted",
          ingredients: [
            ["Tempeh", "4 oz", 220, "cook"],
            ["Broccoli", "2 cups florets", 60, "cook"],
            ["Barley (cooked)", "3/4 cup", 145, "cook"],
          ],
        },
      },
    },
    {
      day: 4,
      total: 1469,
      meals: {
        breakfast: {
          name: "Overnight Oats",
          cal: 508,
          ingredients: [
            ["Rolled oats", "1/2 cup", 150],
            ["Soy milk", "1 cup", 100],
            ["Chia seeds", "1 tbsp", 60],
            ["Cinnamon", "1/2 tsp", 3],
            ["Apple", "1", 95],
            ["Pecan halves", "12", 100],
          ],
        },
        lunch: {
          name: "White Bean Salad",
          cal: 360,
          ingredients: [
            ["Cannellini beans", "1 cup", 225, "cook"],
            ["Arugula", "2 cups", 10],
            ["Cherry tomatoes", "1/2 cup (~6)", 15],
            ["Olives", "5", 25],
            ["Lemon dressing (no oil)", "juice of 1/2 lemon", 5],
            ["Whole-grain bread (no spread)", "1 slice", 80, "toast"],
          ],
        },
        snack: {
          name: "Edamame & Almonds",
          cal: 245,
          ingredients: [
            ["Edamame", "3/4 cup", 140],
            ["Almonds", "15", 105],
          ],
        },
        dinner: {
          name: "Eggplant & Lentil Curry",
          cal: 356,
          ingredients: [
            ["Red lentils", "3/4 cup cooked", 170, "cook"],
            ["Roasted eggplant", "1 cup", 35, "cook"],
            ["Tomato-ginger sauce (no oil)", "1/2 cup", 40, "cook"],
            ["Quinoa (cooked)", "1/2 cup", 111, "cook"],
          ],
        },
      },
    },
    {
      day: 5,
      total: 1468,
      meals: {
        breakfast: {
          name: "Soy Protein Smoothie",
          cal: 398,
          ingredients: [
            ["Soy milk", "1 cup", 100],
            ["Silken tofu", "1/2 cup", 68],
            ["Banana", "1/2", 53],
            ["Blueberries", "1/2 cup", 42],
            ["Flaxseed", "1 tbsp", 37],
            ["Almond butter", "1 tbsp", 98],
          ],
        },
        lunch: {
          name: "Quinoa & Black Bean Bowl",
          cal: 410,
          ingredients: [
            ["Quinoa (cooked)", "3/4 cup", 166, "cook"],
            ["Black beans", "3/4 cup", 170, "cook"],
            ["Avocado", "1/4 medium", 60],
            ["Salsa", "1/4 cup", 10],
            ["Cilantro-lime (no oil)", "1 tbsp lime + cilantro", 4],
          ],
        },
        snack: {
          name: "Apple & Walnuts",
          cal: 285,
          ingredients: [
            ["Apple", "1", 95],
            ["Walnuts", "1/4 cup", 190],
          ],
        },
        dinner: {
          name: "Tempeh & Brussels Sprouts",
          cal: 375,
          ingredients: [
            ["Grilled tempeh", "4 oz", 220, "cook"],
            ["Roasted Brussels sprouts", "1 cup", 55, "cook"],
            ["Sweet potato wedges", "1 small potato", 100, "cook"],
          ],
        },
      },
    },
    {
      day: 6,
      total: 1481,
      meals: {
        breakfast: {
          name: "Barley Porridge",
          cal: 447,
          ingredients: [
            ["Barley", "1/2 cup", 97, "cook"],
            ["Soy milk", "1 cup", 100],
            ["Pear", "1", 100],
            ["Chia seeds", "1 tbsp", 60],
            ["Hazelnuts", "10", 90],
          ],
        },
        lunch: {
          name: "Hummus Sandwich",
          cal: 377,
          ingredients: [
            ["Whole-grain bread", "2 slices", 160, "toast"],
            ["Hummus", "1/3 cup", 130],
            ["Avocado", "1/4 medium", 60],
            ["Cucumber", "1/2 cup sliced", 8],
            ["Sprouts", "1/2 cup", 4],
            ["Roasted red peppers", "1/2 pepper (water-packed)", 15],
          ],
        },
        snack: {
          name: "Edamame & Pistachios",
          cal: 250,
          ingredients: [
            ["Edamame", "1 cup", 190],
            ["Pistachios", "15", 60],
          ],
        },
        dinner: {
          name: "Soba Noodles with Tofu",
          cal: 407,
          ingredients: [
            ["Buckwheat soba", "1 cup cooked", 113, "cook"],
            ["Baked tofu", "5 oz", 205, "cook"],
            ["Edamame", "1/4 cup shelled", 47],
            ["Cabbage", "1 cup shredded", 22, "cook"],
            ["Sesame-ginger dressing (no oil)", "1 tbsp", 20],
          ],
        },
      },
    },
    {
      day: 7,
      total: 1390,
      meals: {
        breakfast: {
          name: "Buckwheat Pancakes",
          cal: 450,
          ingredients: [
            ["Buckwheat pancakes (made with soy milk)", "2", 320, "cook"],
            ["Warm berries", "1/2 cup", 35, "cook"],
            ["Walnuts", "2 tbsp", 95],
          ],
        },
        lunch: {
          name: "Split Pea Soup & Salad",
          cal: 304,
          ingredients: [
            ["Yellow split pea soup", "1.5 cups", 280, "cook"],
            ["Mixed greens", "2 cups", 10],
            ["Balsamic (no oil)", "1 tbsp", 14],
          ],
        },
        snack: {
          name: "Pear & Almond Butter",
          cal: 295,
          ingredients: [
            ["Pear", "1", 100],
            ["Almond butter", "2 tbsp", 195],
          ],
        },
        dinner: {
          name: "Stuffed Bell Peppers",
          cal: 341,
          method: "Baked (no oil)",
          ingredients: [
            ["Bell peppers", "2", 75, "cook"],
            ["TVP or lentils", "1/2 cup cooked lentils or 1/4 cup dry TVP", 115, "cook"],
            ["Quinoa", "1/2 cup cooked", 111, "cook"],
            ["Tomato sauce", "1/2 cup", 40, "cook"],
          ],
        },
      },
    },
  ],
};
