import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { NotFoundComponent } from './not-found/not-found.component';

const routes: Routes = [

  {path:'', component: HomeComponent},
  {path:'aboutComponent', component:AboutComponent},
  {path:'contactComponent', component:ContactComponent},


  // wildcard-routing 
  { path: '', component: HomeComponent },
  { path: '', redirectTo: ' ', pathMatch: 'full' },

  { path: '**', component: NotFoundComponent }



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }









// wildcard-routing 
// const routes: Routes = [
//   { path: '', redirectTo: 'home', pathMatch: 'full' },
//   { path: 'home', component: HomeComponent },
//   { path: 'products/:id', component: ProductDetailComponent },
//   { path: 'cart', component: CartComponent },
//   // Wildcard route
//   { path: '**', component: NotFoundComponent }
// ];