import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PaintComponent } from './paint/paint.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [],
  imports: [CommonModule, IonicModule, PaintComponent, FormsModule],
  exports: [PaintComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ComponentesModule {}
