// Meal plan data — transcribed from "7-Day Vegetarian Portfolio Meal Plan".
// Calories are estimates (±10–15%). Edit this file to change the plan.
// Ingredient format: [name, quantity] or [name, quantity, flag]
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
      total: 1540,
      meals: {
        breakfast: {
          name: "Oatmeal Bowl",
          cal: 520,
          ingredients: [
            ["Rolled oats", "3/4 cup", "cook"],
            ["Soy milk", "1 cup"],
            ["Flaxseed", "1 tbsp"],
            ["Berries", "1/2 cup"],
            ["Almonds", "15"],
          ],
        },
        lunch: {
          name: "Chickpea & Barley Bowl",
          cal: 420,
          ingredients: [
            ["Barley (cooked)", "1 cup", "cook"],
            ["Chickpeas", "3/4 cup", "cook"],
            ["Cucumber", "1/2 cup diced"],
            ["Tomato", "1 small"],
            ["Fresh herbs", "2 tbsp"],
            ["Lemon dressing (no oil)", "juice of 1/2 lemon"],
          ],
        },
        snack: {
          name: "Edamame & Apple",
          cal: 240,
          ingredients: [
            ["Steamed edamame", "1 cup"],
            ["Apple", "1 small"],
          ],
        },
        dinner: {
          name: "Tofu & Eggplant",
          cal: 360,
          method: "Water-sautéed",
          ingredients: [
            ["Tofu", "5 oz", "cook"],
            ["Eggplant", "1.5 cups cubed", "cook"],
            ["Garlic", "2 cloves", "cook"],
            ["Low-sodium soy sauce", "1 tbsp"],
            ["Quinoa (cooked)", "1/2 cup", "cook"],
          ],
        },
      },
    },
    {
      day: 2,
      total: 1300,
      meals: {
        breakfast: {
          name: "Soy Yogurt Parfait",
          cal: 420,
          ingredients: [
            ["Soy yogurt", "1 cup"],
            ["Chia seeds", "1 tbsp"],
            ["Strawberries", "1/2 cup"],
            ["Walnuts", "1/4 cup"],
          ],
        },
        lunch: {
          name: "Lentil Soup & Toast",
          cal: 330,
          ingredients: [
            ["Brown lentil & vegetable soup", "1.5 cups", "cook"],
            ["Sprouted whole-grain toast (no spread)", "1 slice", "toast"],
          ],
        },
        snack: {
          name: "Orange & Pistachios",
          cal: 150,
          ingredients: [
            ["Orange", "1 medium"],
            ["Pistachios", "15"],
          ],
        },
        dinner: {
          name: "Black Bean & Okra Skillet",
          cal: 400,
          ingredients: [
            ["Black beans", "1 cup", "cook"],
            ["Okra", "1 cup", "cook"],
            ["Tomato", "1 medium", "cook"],
            ["Cumin", "1 tsp"],
            ["Whole-wheat tortilla", "1", "toast"],
          ],
        },
      },
    },
    {
      day: 3,
      total: 1500,
      meals: {
        breakfast: {
          name: "Tofu Scramble",
          cal: 320,
          ingredients: [
            ["Tofu", "5 oz", "cook"],
            ["Turmeric", "1/2 tsp"],
            ["Spinach", "2 cups raw", "cook"],
            ["Red bell pepper or zucchini (diced)", "1/2 cup", "cook"],
            ["Whole-grain toast (no spread)", "1 slice", "toast"],
          ],
        },
        lunch: {
          name: "Almond Butter Wrap",
          cal: 480,
          ingredients: [
            ["Whole-grain wrap", "1", "toast"],
            ["Almond butter", "2 tbsp"],
            ["Banana", "1"],
            ["Hemp seeds", "1 tbsp"],
            ["Baby carrots", "8"],
          ],
        },
        snack: {
          name: "Roasted Chickpeas & Pear",
          cal: 230,
          ingredients: [
            ["Roasted chickpeas", "1/2 cup"],
            ["Pear", "1"],
          ],
        },
        dinner: {
          name: "Tempeh & Broccoli",
          cal: 470,
          method: "Baked / dry-roasted",
          ingredients: [
            ["Tempeh", "4 oz", "cook"],
            ["Broccoli", "2 cups florets", "cook"],
            ["Barley (cooked)", "3/4 cup", "cook"],
          ],
        },
      },
    },
    {
      day: 4,
      total: 1510,
      meals: {
        breakfast: {
          name: "Overnight Oats",
          cal: 530,
          ingredients: [
            ["Rolled oats", "3/4 cup"],
            ["Soy milk", "1 cup"],
            ["Chia seeds", "1 tbsp"],
            ["Cinnamon", "1/2 tsp"],
            ["Apple", "1"],
            ["Pecan halves", "12"],
          ],
        },
        lunch: {
          name: "White Bean Salad",
          cal: 370,
          ingredients: [
            ["Cannellini beans", "1 cup", "cook"],
            ["Arugula", "2 cups"],
            ["Cherry tomatoes", "1/2 cup (~6)"],
            ["Olives", "5"],
            ["Lemon dressing (no oil)", "juice of 1/2 lemon"],
            ["Whole-grain bread (no spread)", "1 slice", "toast"],
          ],
        },
        snack: {
          name: "Edamame & Almonds",
          cal: 240,
          ingredients: [
            ["Edamame", "3/4 cup"],
            ["Almonds", "15"],
          ],
        },
        dinner: {
          name: "Eggplant & Lentil Curry",
          cal: 370,
          ingredients: [
            ["Red lentils", "3/4 cup cooked", "cook"],
            ["Roasted eggplant", "1 cup", "cook"],
            ["Tomato-ginger sauce (no oil)", "1/2 cup", "cook"],
            ["Quinoa (cooked)", "1/2 cup", "cook"],
          ],
        },
      },
    },
    {
      day: 5,
      total: 1440,
      meals: {
        breakfast: {
          name: "Soy Protein Smoothie",
          cal: 380,
          ingredients: [
            ["Soy milk", "1 cup"],
            ["Silken tofu", "1/2 cup"],
            ["Banana", "1/2"],
            ["Blueberries", "1/2 cup"],
            ["Flaxseed", "1 tbsp"],
            ["Almond butter", "1 tbsp"],
          ],
        },
        lunch: {
          name: "Quinoa & Black Bean Bowl",
          cal: 400,
          ingredients: [
            ["Quinoa (cooked)", "3/4 cup", "cook"],
            ["Black beans", "3/4 cup", "cook"],
            ["Avocado", "1/4 medium"],
            ["Salsa", "1/4 cup"],
            ["Cilantro-lime (no oil)", "1 tbsp lime + cilantro"],
          ],
        },
        snack: {
          name: "Apple & Walnuts",
          cal: 280,
          ingredients: [
            ["Apple", "1"],
            ["Walnuts", "1/4 cup"],
          ],
        },
        dinner: {
          name: "Tempeh & Brussels Sprouts",
          cal: 380,
          ingredients: [
            ["Grilled tempeh", "4 oz", "cook"],
            ["Roasted Brussels sprouts", "1 cup", "cook"],
            ["Sweet potato wedges", "1 small potato", "cook"],
          ],
        },
      },
    },
    {
      day: 6,
      total: 1570,
      meals: {
        breakfast: {
          name: "Barley Porridge",
          cal: 520,
          ingredients: [
            ["Barley", "3/4 cup", "cook"],
            ["Soy milk", "1 cup"],
            ["Pear", "1"],
            ["Chia seeds", "1 tbsp"],
            ["Hazelnuts", "15"],
          ],
        },
        lunch: {
          name: "Hummus Sandwich",
          cal: 360,
          ingredients: [
            ["Whole-grain bread", "2 slices", "toast"],
            ["Hummus", "1/3 cup"],
            ["Avocado", "1/4 medium"],
            ["Cucumber", "1/2 cup sliced"],
            ["Sprouts", "1/2 cup"],
            ["Roasted red peppers", "1/2 pepper (water-packed)"],
          ],
        },
        snack: {
          name: "Edamame & Pistachios",
          cal: 270,
          ingredients: [
            ["Edamame", "1 cup"],
            ["Pistachios", "15"],
          ],
        },
        dinner: {
          name: "Soba Noodles with Tofu",
          cal: 420,
          ingredients: [
            ["Buckwheat soba", "1 cup cooked", "cook"],
            ["Baked tofu", "5 oz", "cook"],
            ["Edamame", "1/4 cup shelled"],
            ["Cabbage", "1 cup shredded", "cook"],
            ["Sesame-ginger dressing (no oil)", "1 tbsp"],
          ],
        },
      },
    },
    {
      day: 7,
      total: 1370,
      meals: {
        breakfast: {
          name: "Buckwheat Pancakes",
          cal: 450,
          ingredients: [
            ["Buckwheat pancakes (made with soy milk)", "2", "cook"],
            ["Warm berries", "1/2 cup", "cook"],
            ["Walnuts", "2 tbsp"],
          ],
        },
        lunch: {
          name: "Split Pea Soup & Salad",
          cal: 310,
          ingredients: [
            ["Yellow split pea soup", "1.5 cups", "cook"],
            ["Mixed greens", "2 cups"],
            ["Balsamic (no oil)", "1 tbsp"],
          ],
        },
        snack: {
          name: "Pear & Almond Butter",
          cal: 290,
          ingredients: [
            ["Pear", "1"],
            ["Almond butter", "2 tbsp"],
          ],
        },
        dinner: {
          name: "Stuffed Bell Peppers",
          cal: 320,
          method: "Baked (no oil)",
          ingredients: [
            ["Bell peppers", "2", "cook"],
            ["TVP or lentils", "1/2 cup cooked lentils or 1/4 cup dry TVP", "cook"],
            ["Quinoa", "1/2 cup cooked", "cook"],
            ["Tomato sauce", "1/2 cup", "cook"],
          ],
        },
      },
    },
  ],
};
