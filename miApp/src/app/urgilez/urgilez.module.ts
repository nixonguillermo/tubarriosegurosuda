import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { UrgilezPageRoutingModule } from './urgilez-routing.module';

import { UrgilezPage } from './urgilez.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UrgilezPageRoutingModule
  ],
  declarations: [UrgilezPage]
})
export class UrgilezPageModule {}
