import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'imageFilter', standalone: true })
export class ImageFilterPipe implements PipeTransform {
  transform(images: any, criteria: string): any {
    if (criteria === 'all') {
      return images;
    }
    return images.filter((image: { Categoria: string }) => {
      return image.Categoria === criteria;
    });
  }
}
