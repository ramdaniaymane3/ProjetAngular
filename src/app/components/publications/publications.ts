import { HttpClient } from '@angular/common/http';
import { afterNextRender, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface Publication {
  id: number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-publications',
  templateUrl: './publications.html',
})
export class Publications {
  protected readonly publications = signal<Publication[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);

  constructor() {
    const http = inject(HttpClient);
    const publications$ = http.get<Publication[]>('https://jsonplaceholder.typicode.com/posts', {
      params: { _limit: 5 },
    }).pipe(takeUntilDestroyed());

    afterNextRender(() => {
      publications$.subscribe({
        next: (publications) => {
          this.publications.set(publications);
          this.loading.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
        },
      });
    });
  }
}
