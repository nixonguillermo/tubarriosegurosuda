import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },  {
<<<<<<< HEAD
    path: 'mendoza',
    loadChildren: () => import('./mendoza/mendoza.module').then( m => m.MendozaPageModule)
=======
<<<<<<< HEAD
    path: 'caiza',
    loadChildren: () => import('./caiza/caiza.module').then( m => m.CaizaPageModule)
=======
    path: 'urgilez',
    loadChildren: () => import('./urgilez/urgilez.module').then( m => m.UrgilezPageModule)
>>>>>>> c5b1a126849b6f81b6a652dfeb7984568e4c7a8a
>>>>>>> f6b65078f5249d341f2b79e2c966a2dcd59ef52c
  },
  {
    path: 'mendoza',
    loadChildren: () => import('./mendoza/mendoza.module').then( m => m.MendozaPageModule)
  },
  {
    path: 'caiza',
    loadChildren: () => import('./caiza/caiza.module').then( m => m.CaizaPageModule)
  },

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
