import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('affiche les publications reçues de l’API', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    const request = http.expectOne('https://jsonplaceholder.typicode.com/posts?_limit=5');
    expect(request.request.method).toBe('GET');
    request.flush([{ id: 1, title: 'Première publication', body: 'Contenu de la publication' }]);

    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#publications-title')?.textContent).toContain('Publications');
    expect(compiled.textContent).toContain('Première publication');
    expect(compiled.textContent).toContain('Contenu de la publication');
    http.verify();
  });
});
