// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-wed',
  
  templateUrl: './wed.component.html',
  styleUrls: ['./wed.component.scss'],
  standalone:true,
  imports:[FormsModule,RouterLink]
})
export class  wedComponent{
  
}
