import { Component } from '@angular/core';
import { Image } from '../../models/image';

@Component({
  selector: 'app-slider',
  imports: [],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})

export class Slider {
  images : Image[] = [
    new Image(1 , "assets/11.jpg" , "Image 1"),
    new Image(2 , "assets/22.jpg" , "Image 2"),
    new Image(3 , "assets/33.jpg" , "Image 3"),
    new Image(4 , "assets/p5.jpg" , "Image 4"),  
    new Image(5 , "assets/p3.jpg" , "Image 5")  
  ];

  currentIndex : number = 0 ;
  interValid : any ;

  display() : void{
    this.interValid = setInterval(() => {
      this.next();
    },2000);
  }

  stop() : void{
    clearInterval(this.interValid);
  }

  next() : void{
    this.currentIndex =
    (this.currentIndex + 1 ) % this.images.length ;
  }

  prev() : void {
    this.currentIndex = 
    (this.currentIndex - 1 + this.images.length) % this.images.length ;
  }

}
