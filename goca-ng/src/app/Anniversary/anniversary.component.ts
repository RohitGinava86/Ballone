// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-anniversary',
  
  templateUrl: './anniversary.component.html',
  styleUrls: ['./anniversary.component.scss'],
  standalone:true,
  imports:[FormsModule,RouterLink]
})
export class  AnniversaryComponent{
  
}
