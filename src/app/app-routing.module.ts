import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ViewComponent } from './view/view.component';
import { RecipeComponent } from './recipe/recipe.component';

const routes: Routes = [
  {path:'',component:HomeComponent},
  // {path:'/view',component:ViewComponent}
  { path: 'view', component: ViewComponent },
  { path: 'recipe/:foodName', component: RecipeComponent },
  { path: '', redirectTo: '/', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
