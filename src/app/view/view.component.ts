import { Component } from '@angular/core';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.css']
})
export class ViewComponent {

  // foods = [
  //   { name: 'Pizza', desc: 'Cheesy delight with toppings.', img: 'https://www.pngmart.com/files/1/Pepperoni-Pizza-Transparent-PNG.png' },
  //   { name: 'Burger', desc: 'Juicy and delicious.', img: 'https://png.pngtree.com/png-vector/20241225/ourmid/pngtree-juicy-stacked-burger-with-melting-cheese-and-sauce-png-image_14877138.png' },
  //   { name: 'Pasta', desc: 'Italian classic with sauce.', img: 'https://wallpapercave.com/wp/wp14903993.png' }
  // ];
  fastFoods = [
    { name: 'Pizza', desc: 'Cheesy delight with toppings.', img: 'https://www.pngmart.com/files/1/Pepperoni-Pizza-Transparent-PNG.png' },
    { name: 'Burger', desc: 'Juicy and delicious.', img: 'https://png.pngtree.com/png-vector/20241225/ourmid/pngtree-juicy-stacked-burger-with-melting-cheese-and-sauce-png-image_14877138.png' },
    { name: 'Pasta', desc: 'Italian classic with sauce.', img: 'https://wallpapercave.com/wp/wp14903993.png' }
  ];

  keralaFoods = [
    { name: 'Palappam', desc: 'Traditional feast with many dishes.', img: 'https://vaya.in/recipes/wp-content/uploads/2018/03/Palappam.jpg' },
    { name: 'Dosa', desc: 'Soft appam served with veg stew.', img: 'https://png.pngtree.com/png-vector/20240131/ourmid/pngtree-masala-dosa-indian-traditional-food-with-sambhar-png-image_11521730.png' },
    { name: 'Puttu',desc: 'Soft Puttu with Kadala curry.', img:'https://i.pinimg.com/originals/95/9f/27/959f27d0057b33cd232812ad01ce2d7c.jpg'}
  ];

  juices = [
    { name: 'Mango Juice', desc: 'Refreshing summer drink.', img: 'https://png.pngtree.com/png-vector/20240607/ourmid/pngtree-splash-of-summer-mango-juice-png-image_12652755.png' },
    { name: 'Water Melon Juice', desc: 'Freshly squeezed Water Melon.', img: 'https://png.pngtree.com/png-clipart/20210128/ourlarge/pngtree-summer-watermelon-juice-drink-png-image_2810664.jpg' },
    { name: 'Black Burry Smoothie', desc: 'Freshly smoothie.', img: 'https://static.vecteezy.com/system/resources/previews/027/145/725/original/healthy-blackberry-smoothie-perfect-for-drink-catalog-ai-generated-png.png' }
  ];

  northIndianFoods = [
    { name: 'Paneer Butter Masala', desc: 'Rich and creamy curry.', img: 'https://the7spices.com/wp-content/uploads/2023/12/Paneer_Butter_Masala.png' },
    { name: 'Butter Naan', desc: 'Soft and buttery naan.', img: 'https://indibites.in/wp-content/uploads/2021/03/garlic.png' },
    { name: 'Chicken Fried Rice', desc: 'Soft and tasty fried rice.', img: 'https://static.vecteezy.com/system/resources/thumbnails/049/175/776/small_2x/fried-rice-dish-ai-generative-free-png.png' }
  ];

}
