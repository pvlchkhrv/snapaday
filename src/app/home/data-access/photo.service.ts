import { Injectable, signal } from '@angular/core';
import { PhotoData } from 'src/app/shared/interfaces/photo';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  // sources
  add$ = new Subject<void>();

  // state
  photos = signal<PhotoData[]>([]);

  constructor() {
    this.add$
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.photos.update((photos) => [...photos]));
  }
}
