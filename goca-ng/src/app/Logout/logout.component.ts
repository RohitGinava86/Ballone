// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-logout',
  
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss'],
  standalone:true,
  imports:[FormsModule,RouterLink]
})
export class  LogoutComponent{
  
}
