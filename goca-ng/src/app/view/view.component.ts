// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-view',
  
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss'],
  standalone:true,
  imports:[FormsModule,RouterLink]
})
export class  ViewComponent{
  
}
