import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';

import { HomePageModule } from './home.module';
import { HomePage } from './home.page';
import { PokemonResponse, PokemonService } from '../services/pokemon.service';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let pokemonService: PokemonService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageModule, HttpClientModule, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    pokemonService = TestBed.inject(PokemonService);
    fixture.detectChanges();
  });

  it('should create and display exact button label', () => {
    expect(component).toBeTruthy();
    const button = fixture.nativeElement.querySelector('ion-button');
    expect(button?.textContent?.trim()).toBe('Buscar Pokémon');
  });

  it('should show loading spinner while request is pending', () => {
    const subject = new Subject<PokemonResponse>();
    vi.spyOn(pokemonService, 'buscarPokemonAleatorio').mockReturnValue(
      subject.asObservable()
    );

    component.buscarPokemon();
    fixture.detectChanges();

    expect(component.carregando).toBe(true);
    expect(fixture.nativeElement.querySelector('ion-spinner')).toBeTruthy();

    subject.complete();
  });

  it('should render pokemon sprite, name and weight in kg on success', () => {
    vi.spyOn(pokemonService, 'buscarPokemonAleatorio').mockReturnValue(
      of({
        id: 26,
        name: 'raichu',
        weight: 300,
        sprites: {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png',
        },
      })
    );

    component.buscarPokemon();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    const img = fixture.nativeElement.querySelector('ion-img');
    expect(component.carregando).toBe(false);
    expect(img).toBeTruthy();
    expect(text).toContain('raichu');
    expect(text).toContain('30 kg');
  });

  it('should display friendly error message when API request fails', () => {
    vi.spyOn(pokemonService, 'buscarPokemonAleatorio').mockReturnValue(
      throwError(() => new Error('Network error'))
    );

    component.buscarPokemon();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(component.carregando).toBe(false);
    expect(component.pokemon).toBeNull();
    expect(text).toContain('Não foi possível consultar a PokéAPI no momento');
  });
});
