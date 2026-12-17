import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CaizaPage } from './caiza.page';

const routes: Routes = [
  {
    path: '',
    component: CaizaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CaizaPageRoutingModule {}
