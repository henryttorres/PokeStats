import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { Subject, of, throwError } from 'rxjs';

import { OutroPokemonPageModule } from './outro-pokemon.module';
import { OutroPokemonPage } from './outro-pokemon.page';
import { PokemonResponse, PokemonService } from '../services/pokemon.service';

describe('OutroPokemonPage', () => {
  let component: OutroPokemonPage;
  let fixture: ComponentFixture<OutroPokemonPage>;
  let pokemonService: PokemonService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        OutroPokemonPageModule,
        HttpClientModule,
        RouterModule.forRoot([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(OutroPokemonPage);
    component = fixture.componentInstance;
    pokemonService = TestBed.inject(PokemonService);
    fixture.detectChanges();
  });

  it('should create and display exact button label', () => {
    expect(component).toBeTruthy();
    const button = fixture.nativeElement.querySelector('ion-button');
    expect(button?.textContent?.trim()).toBe('Buscar Outro Pokémon');
  });

  it('should show loading spinner while request is pending', () => {
    const subject = new Subject<PokemonResponse>();
    vi.spyOn(pokemonService, 'buscarPokemonAleatorio').mockReturnValue(
      subject.asObservable()
    );

    component.buscarOutroPokemon();
    fixture.detectChanges();

    expect(component.carregando).toBe(true);
    expect(fixture.nativeElement.querySelector('ion-spinner')).toBeTruthy();

    subject.complete();
  });

  it('should render pokemon sprite, name and decimal weight in kg on success', () => {
    vi.spyOn(pokemonService, 'buscarPokemonAleatorio').mockReturnValue(
      of({
        id: 6,
        name: 'charizard',
        weight: 905,
        sprites: {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',
        },
      })
    );

    component.buscarOutroPokemon();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    const img = fixture.nativeElement.querySelector('ion-img');
    expect(component.carregando).toBe(false);
    expect(img).toBeTruthy();
    expect(text).toContain('charizard');
    expect(text).toContain('90.5 kg');
  });

  it('should display friendly error message when API request fails', () => {
    vi.spyOn(pokemonService, 'buscarPokemonAleatorio').mockReturnValue(
      throwError(() => new Error('Network error'))
    );

    component.buscarOutroPokemon();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(component.carregando).toBe(false);
    expect(component.pokemon).toBeNull();
    expect(text).toContain('Não foi possível consultar a PokéAPI no momento');
  });
});
