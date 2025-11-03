// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-setting',
  
  templateUrl: './setting.component.html',
  styleUrls: ['./setting.component.scss'],
  standalone:true,
  imports:[FormsModule,RouterLink]
})
export class  SettingComponent{
  
}
