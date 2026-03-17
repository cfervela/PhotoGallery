import {Injectable} from '@angular/core';

interface Image {
  id: number;
  Categoria: string;
  url: string;
}


@Injectable()
export class ImageService {
  visibleImages: Image[] = [];
  getImages(){
    return this.visibleImages = IMAGES.slice(0);
  }

  getImage(id: number){
    return IMAGES.slice(0).find(image => image.id === id);
  }
}

//array that holds the images
const IMAGES: Image[] = [
  {"id": 1,  "Categoria": "dystopian", "url": "assets/img/hungerGames.jpeg"},
  {"id": 2,  "Categoria": "romance",   "url": "assets/img/beachRead.jpeg"},
  {"id": 3,  "Categoria": "classics",  "url": "assets/img/persuasion.jpeg"},
  {"id": 4,  "Categoria": "fantasy",   "url": "assets/img/katabasis.jpeg"},
  {"id": 5,  "Categoria": "dystopian", "url": "assets/img/catchingFire.jpeg"},  // capital F
  {"id": 6,  "Categoria": "romance",   "url": "assets/img/readyOrNot.jpeg"},
  {"id": 7,  "Categoria": "classics",  "url": "assets/img/prideAndPrejudice.jpeg"},
  {"id": 8,  "Categoria": "fantasy",   "url": "assets/img/Babel.jpeg"},          // capital B
  {"id": 9,  "Categoria": "dystopian", "url": "assets/img/mockingjay.jpeg"},
  {"id": 10, "Categoria": "romance",   "url": "assets/img/funnyYouShouldAsk.jpeg"},
  {"id": 11, "Categoria": "classics",  "url": "assets/img/customCountry.jpeg"},  // capital C
  {"id": 12, "Categoria": "fantasy",   "url": "assets/img/vicious.jpeg"},
  {"id": 13, "Categoria": "dystopian", "url": "assets/img/theSelection.jpeg"},
  {"id": 14, "Categoria": "romance",   "url": "assets/img/firstTimeCaller.jpeg"},
  {"id": 15, "Categoria": "classics",  "url": "assets/img/wutheringHeights.jpeg"},
  {"id": 16, "Categoria": "fantasy",   "url": "assets/img/immortality.jpeg"},
]
