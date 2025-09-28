import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-recipe',
  templateUrl: './recipe.component.html',
  styleUrls: ['./recipe.component.css']
})
export class RecipeComponent implements OnInit {

  foodName: string = '';
  recipe: any;

  recipes: any = {
    'Pizza': {
      img: 'https://www.pngmart.com/files/1/Pepperoni-Pizza-Transparent-PNG.png',
      ingredients: ['Pizza Base', 'Cheese', 'Tomato Sauce', 'Vegetables', 'Oregano'],
      steps: [
        'Preheat oven to 220°C.',
        'Spread tomato sauce on pizza base.',
        'Add cheese and toppings.',
        'Bake for 15-20 mins until golden.'
      ]
    },
    'Burger': {
      img: 'https://png.pngtree.com/png-vector/20241225/ourmid/pngtree-juicy-stacked-burger-with-melting-cheese-and-sauce-png-image_14877138.png',
      ingredients: ['Burger Bun', 'Patty', 'Cheese', 'Lettuce', 'Sauce'],
      steps: [
        'Grill the patty.',
        'Toast the buns.',
        'Add patty, cheese, and veggies.',
        'Serve with fries.'
      ]
    },
    'Pasta': {
      img: 'https://wallpapercave.com/wp/wp14903993.png',
      ingredients: ['Pasta', 'Olive Oil', 'Garlic', 'Tomato Sauce', 'Cheese'],
      steps: [
        'Boil pasta until al dente.',
        'Cook garlic in olive oil.',
        'Add tomato sauce and pasta.',
        'Mix well and serve hot.'
      ]
    },
    'Palappam': {
      img: 'https://vaya.in/recipes/wp-content/uploads/2018/03/Palappam.jpg',
      ingredients: ['Raw Rice – 1 cup (usually raw rice like Kerala Matta rice or ponni rice)',
         'Cooked Rice – 2 tablespoons (optional, helps fermentation)l',
          'Grated Coconut – ½ cup (or coconut milk for richer taste)', 
          'Yeast – ½ teaspoon (or use fermented batter without yeast for traditional method)',
           'Sugar – 1 teaspoon (helps fermentation)',
          'Salt – ½ teaspoon (or to taste)',
        'Water – as needed to make a pouring consistency batter'],
      steps: [
        'Soak raw rice for 4–5 hours.',
        'Grind soaked rice with cooked rice and grated coconut into a smooth batter.',
        'Add yeast (if using) and sugar, mix well.',
        'Let the batter ferment for 6–8 hours (or overnight) until it rises.',
        'Add salt before cooking.',
        'Cook in a small wok/pan: pour a ladle of batter, swirl to make thin edges, cover and cook until the center is soft and the edges are crisp.'
      ]
    },
    'Dosa': {
      img: 'https://png.pngtree.com/png-vector/20240131/ourmid/pngtree-masala-dosa-indian-traditional-food-with-sambhar-png-image_11521730.png',
      ingredients: ['Raw Rice – 2 cups (usually parboiled rice or idli rice)',
         'Urad Dal (Split Black Gram) – ½ cup',
          'Fenugreek Seeds – 1 teaspoon (optional, helps fermentation and gives flavor)', 
          'Salt – to taste',
           'Water – as needed for batter consistency',
          'Oil or Ghee – for cooking'],
      steps: [
        'Soak rice, urad dal, and fenugreek seeds separately for 4–6 hours.',
        'Grind urad dal into a smooth, fluffy batter with little water. Grind rice to a slightly coarse batter.',
        'Mix both batters together in a large bowl, add salt, and cover.',
        'Ferment the batter overnight or for 8–12 hours until it rises.',
        'Cook Dosas: Heat a non-stick tawa/pan, pour a ladle of batter, spread thin in a circular motion, drizzle oil around edges, and cook until golden and crisp.'
      ]
    },
    'Puttu': {
      img: 'https://i.pinimg.com/originals/95/9f/27/959f27d0057b33cd232812ad01ce2d7c.jpg',
      ingredients: ['Rice Flour – 2 cups (use roasted rice flour for better texture)',
         'Grated Coconut – 1 cup (fresh is best)',
          'Salt – ½ teaspoon or to taste',
           'Water – as needed to sprinkle and moisten the flour'
          ],
      steps: [
        'Mix Rice Flour and Salt: In a bowl, sprinkle water little by little and mix with hands until it becomes crumbly but moist (not doughy).',
        'Layer in Puttu Maker: In a puttu maker, layer grated coconut and moistened rice flour alternately. Top with coconut.',
        'Steam: Place the puttu maker over boiling water and steam for 5–10 minutes until cooked.',
        'Serve: Traditionally served with Kadala Curry (black chickpeas curry) or banana and sugar/jaggery.'
      ]
    },
    'Mango Juice': {
      img: 'https://png.pngtree.com/png-vector/20240607/ourmid/pngtree-splash-of-summer-mango-juice-png-image_12652755.png',
      ingredients: ['Ripe Mangoes – 2 large.',
         'Water – 1 to 1½ cups (adjust based on thickness)',
          'Sugar or Honey – 2–3 teaspoons (optional, depending on sweetness of mangoes)', 
          'Ice Cubes – as needed', 
          'ChLemon Juice – ½ teaspoon (optional, for a tangy flavor)eese'],
      steps: [
        'Peel the mangoes and chop the pulp into pieces.',
        'Add mango pulp, water, and sugar/honey into a blender.',
        'Blend until smooth and creamy.',
        'Add lemon juice if desired and mix again.',
        'Serve chilled with ice cubes.'
      ]
    },
    'Water Melon Juice': {
      img: 'https://png.pngtree.com/png-clipart/20210128/ourlarge/pngtree-summer-watermelon-juice-drink-png-image_2810664.jpg',
      ingredients: ['Watermelon – 3 cups, cubed and deseeded',
         'Water – ½ cup (optional, for thinner juice)',
          'Sugar or Honey – 1–2 teaspoons (optional, depending on sweetness)',
           'Lime or Lemon Juice – ½ teaspoon (optional, for tang)',
            'Ice Cubes – as needed'],
      steps: [
        'Cut the watermelon into cubes and remove the seeds.',
        'Add watermelon, water (if using), and sugar/honey into a blender.',
        'Blend until smooth.',
        'Add lime or lemon juice if desired, and blend again.',
        'Serve chilled with ice cubes.'
      ]
    },
     'Black Burry Smoothie': {
      img: 'https://static.vecteezy.com/system/resources/previews/027/145/725/original/healthy-blackberry-smoothie-perfect-for-drink-catalog-ai-generated-png.png',
      ingredients: ['Blackberries – 1 cup (fresh or frozen)',
         'Banana – 1 ripe banana',
          'Greek Yogurt – ½ cup (or any yogurt)',
           'Milk or Almond Milk – ½ cup (adjust for desired consistency)', 
           'Honey or Maple Syrup – 1–2 teaspoons (optional, for sweetness)',
          'Ice Cubes – a few, if using fresh berries'],
      steps: [
        'Wash the blackberries thoroughly.',
        'In a blender, add blackberries, banana, yogurt, and milk.',
        'Blend until smooth.',
        'Add honey or maple syrup for extra sweetness.',
        'Add ice cubes and blend again if you want a chilled smoothie.',
        'Serve immediately.'
      ]
    },
     'Paneer Butter Masala': {
      img: 'https://the7spices.com/wp-content/uploads/2023/12/Paneer_Butter_Masala.png',
      ingredients: ['Paneer (cottage cheese) – 250g, cubed',
         'Butter – 2 tablespoons', 
         'GarlOil – 1 tablespoonic',
          'Onion – 1 large, finely chopped',
           'Tomatoes – 3 medium, pureed',
          'Ginger-Garlic Paste – 1 tablespoon',
          'Cashew Nuts – 10–12, soaked in warm water and ground to paste',
          'Fresh Cream – ¼ cup',
          'Red Chili Powder – 1 teaspoon',
          'Turmeric Powder – ½ teaspoon',
          'Garam Masala – 1 teaspoon',
          'Kasuri Methi (dried fenugreek leaves) – 1 teaspoon',
          'Salt – to taste',
          'Sugar – ½ teaspoon (optional)',
          'Coriander Leaves – for garnish'
        ],
      steps: [
        'Heat butter and oil in a pan. Sauté onions until golden brown.',
        'Add ginger-garlic paste and cook until raw smell disappears.',
        'Add tomato puree, red chili powder, turmeric, and salt. Cook until oil separates.',
        'Mix in cashew paste and cook for 2–3 minutes.',
        'Add paneer cubes and gently coat them in the gravy.',  
        'Add cream, garam masala, kasuri methi, and sugar. Simmer for 2–3 minutes.',
        'Garnish with coriander leaves and serve hot with naan or rice.'
      ]
    },
     'Butter Naan': {
      img: 'https://the7spices.com/wp-content/uploads/2023/12/Paneer_Butter_Masala.png',
      ingredients: ['All-purpose flour (Maida) – 2 cups',
         'Active dry yeast – 1 teaspoon',
          'Sugar – 1 teaspoon',
           'Warm water – ¼ cup',
            'CheeYogurt – 2 tablespoonsse',
          'Milk – ¼ cup (warm)',
          'Salt – ½ teaspoon',
          'Baking powder – ½ teaspoon',
          'Butter – 2–3 tablespoons (for brushing)',
          'Oil – 1 tablespoon',
          'Optional: Nigella seeds (kalonji) or sesame seeds for topping'
        ],
      steps: [
        'Dissolve yeast and sugar in warm water. Let it sit 10 minutes until frothy.',
        'In a bowl, mix flour, baking powder, and salt. Add yogurt, milk, oil, and yeast mixture. Knead into a soft dough.',
        'Cover the dough and let it rise for 1–2 hours until it doubles in size.',
        'Divide dough into small balls. Roll each ball into a tear-drop or oval shape.',
        'Heat a skillet or tawa. Cook naan on medium heat until bubbles appear, then flip. Cook both sides until golden.',
        'Brush hot naan generously with butter and sprinkle seeds if desired. Serve warm with curries.'
      ]
    },
    'Chicken Fried Rice': {
      img: 'https://static.vecteezy.com/system/resources/thumbnails/049/175/776/small_2x/fried-rice-dish-ai-generative-free-png.png',
      ingredients: ['Basmati rice – 2 cups (cooked and cooled)',
         'Chicken breast or thigh – 200 grams (cut into small cubes)',
          'Carrot – 1 medium (diced)',
           'Green peas – ½ cup',
            'Capsicum / bell pepper – ½ cup (diced)',
            'Onion – 1 medium (finely chopped)',
            'Garlic – 2 cloves (minced)',
            'Eggs – 2 (beaten)',
            'Soy sauce – 2–3 tablespoons',
            'Oyster sauce – 1 tablespoon (optional)',
            'Salt – to taste',
            'Black pepper powder – ½ teaspoon',
            'Spring onions / scallions – 2–3 (chopped, for garnish)',
            'Oil – 2 tablespoons'
          ],
      steps: [
        'Heat 1 tbsp oil in a wok. Scramble the beaten eggs and keep aside.',
        'In the same wok, add remaining oil, sauté garlic and onion until fragrant.',
        'Add chicken cubes, cook until fully cooked.',
        'Add carrot, peas, capsicum, and sauté 2–3 minutes.',
        'Add cooked rice and mix well.',
        'Pour soy sauce and oyster sauce, season with salt and pepper. Mix evenly.',
        'Add scrambled eggs back, garnish with chopped spring onions, and serve hot.'
      ]
    },
    // You can add more items here (Kerala foods, Juices, North Indian etc.)
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.foodName = this.route.snapshot.paramMap.get('foodName') || '';
    this.recipe = this.recipes[this.foodName]; // fetch the recipe object
  }

}
