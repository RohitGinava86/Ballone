// login.component.ts
import { CommonModule } from '@angular/common';
import { Component,OnInit } from '@angular/core';
import { FormBuilder, FormsModule,FormControl,Validators,FormGroup, ReactiveFormsModule } from '@angular/forms';
import {ActivatedRoute ,Router, RouterModule ,} from '@angular/router';
import { UserService } from '../service/user.service';
import{first}from 'rxjs/operators';
import { get } from 'http';
import { response } from 'express';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  standalone:true,
  imports:[FormsModule,CommonModule,RouterModule,ReactiveFormsModule]
})
export class RegisterComponent {
  loginForm:FormGroup;
  isLoading=false;
  constructor(
    private formBuilder:FormBuilder,
    private router:Router,
    private userService:UserService

  ){
    this.loginForm =this.formBuilder.group({
      username: new FormControl('',[Validators.required]),
      password:new FormControl('',Validators.required)
    });
   

  }
  public login(){
    console.log("Login User..");
    this.isLoading=true;

    this.userService.loginUser(this.loginForm.value).subscribe(
      (response)=>{
        console.log('User response:',response);
        alert("Login successfull")
      },
      (error)=>{
        console.log('User response:',error);
        alert("Login Failed")
      }
    )
    
    
  
  }
}   

