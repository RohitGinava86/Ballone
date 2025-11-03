// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-baby',
  
  templateUrl: './baby.component.html',
  styleUrls: ['./baby.component.scss'],
  standalone:true,
  imports:[FormsModule,RouterLink]
})
export class  BabyComponent{
  
}
