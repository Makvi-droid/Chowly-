import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { HistoryPageRoutingModule } from './history-routing.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,  // Make sure this is here!
    HistoryPageRoutingModule
  ]

})
export class HistoryPageModule {}