import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { CaizaPageRoutingModule } from './caiza-routing.module';

import { CaizaPage } from './caiza.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CaizaPageRoutingModule
  ],
  declarations: [CaizaPage]
})
export class CaizaPageModule {}
