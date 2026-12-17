import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UrgilezPage } from './urgilez.page';

const routes: Routes = [
  {
    path: '',
    component: UrgilezPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UrgilezPageRoutingModule {}
