import { Component } from '@angular/core';
import { ImageService } from './shared/image.service';

@Component({
  selector: 'app-image',
  imports: [],
  templateUrl: './image.html',
  styleUrl: './image.css',
  providers: [ImageService]
})
export class Image {
  constructor(private imageService: ImageService) { }
}
