// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-wedding',
  
  templateUrl: './wedding.component.html',
  styleUrls: ['./wedding.component.scss'],
  standalone:true,
  imports:[FormsModule,RouterLink]
})
export class  WeddingComponent{
  
}
