import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { of } from 'rxjs';

import { HomePageModule } from './home.module';
import { HomePage } from './home.page';
import { PokemonService } from '../services/pokemon.service';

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

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render pokemon name and weight in kg after buscarPokemon', () => {
    const spy = vi
      .spyOn(pokemonService, 'buscarPokemonAleatorio')
      .mockReturnValue(
        of({
          id: 25,
          name: 'pikachu',
          weight: 60,
          sprites: {
            front_default:
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
          },
        })
      );

    component.buscarPokemon();
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(spy).toHaveBeenCalledTimes(1);
    expect(text).toContain('pikachu');
    expect(text).toContain('6 kg');
  });
});
