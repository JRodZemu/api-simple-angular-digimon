import { Component, Input, OnInit } from '@angular/core';
import { Digimon } from 'src/app/modelo/digimon';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paint',
  templateUrl: './paint.component.html',
  styleUrls: ['./paint.component.scss'],
  imports: [FormsModule, IonicModule, CommonModule],
})
export class PaintComponent implements OnInit {
  @Input('digi') digi: Digimon;
  constructor() {
    this.digi = {
      name: '',
      img: '',
      level: '',
    };
  }

  ngOnInit() {}
}
