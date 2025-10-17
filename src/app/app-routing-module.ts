import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
   {
    path: 'genres',
    loadChildren: () => import('./features/genres/genres-module').then(m => m.GenresModule)
  },
  { path: '', redirectTo: 'genres', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
