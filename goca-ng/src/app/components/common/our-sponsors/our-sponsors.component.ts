import { Component, OnInit } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Router } from '@angular/router';

@Component({
    selector: 'app-our-sponsors',
    templateUrl: './our-sponsors.component.html',
    styleUrls: ['./our-sponsors.component.scss']
})
export class OurSponsorsComponent implements OnInit {

    constructor(
        public router: Router
	) { }

    ngOnInit(): void {
    }

    decorationsSlides = {
		loop: true,
		margin: 30,
		nav: true,
		dots: false,
		autoplay: true,
		autoplayTimeout: 3000,
		responsive: {
		  0: {
			items: 1
		  },
		  576: {
			items: 2
		  },
		  768: {
			items: 3
		  },
		  992: {
			items: 4
		  }
		}
	  };
	}