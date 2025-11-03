// view.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-decorater',
  templateUrl: './decorater.component.html',
  styleUrls: ['./decorater.component.scss'],
  standalone:true,
  imports:[FormsModule]
})
export class  DecoraterComponent{
  
}
