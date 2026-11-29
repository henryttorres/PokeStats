import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

import { OutroPokemonPageRoutingModule } from './outro-pokemon-routing.module';
import { OutroPokemonPage } from './outro-pokemon.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OutroPokemonPageRoutingModule,
  ],
  declarations: [OutroPokemonPage],
})
export class OutroPokemonPageModule {}
