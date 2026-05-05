import { Component, OnInit } from '@angular/core';
import { DigiserviceService } from 'src/app/services/digiservice.service';
import { Digimon } from 'src/app/modelo/digimon';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage implements OnInit {
  public digimon: Digimon = {
    name: '',
    img: '',
    level: '',
  };

  constructor(private service: DigiserviceService) {}
  public name: string = '';

  ngOnInit() {}

  get_digimon() {
    this.service.getDigimonByName(this.name).subscribe(
      (data) => {
        (this.digimon.name = data[0].name),
          (this.digimon.img = data[0].img),
          (this.digimon.level = data[0].level);
      },
      (error) => {
        alert('NO EXISTE ESO ES UN POKEMON');
        console.log(error);
      }
    );
  }
}
