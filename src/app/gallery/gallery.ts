import {Component, OnChanges, Input} from '@angular/core';  // removed unused OnChanges
import { NgFor } from '@angular/common';
import { ImageService } from '../image/shared/image.service';
import {filter} from 'rxjs';
import {ImageFilterPipe} from '../image/shared/filter.pipe';

@Component({
  selector: 'app-gallery',
  imports: [NgFor, ImageFilterPipe],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
  providers: [ImageService]
})
export class Gallery {
  title = 'Genres';
  filterBy: string = 'all';
  visibleImages: any[] = [];

  constructor(private imageService: ImageService) {
    this.visibleImages = this.imageService.getImages();
  }
}
