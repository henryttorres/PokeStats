import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { PokemonResponse, PokemonService } from './pokemon.service';

describe('PokemonService', () => {
  let service: PokemonService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(PokemonService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should generate integer IDs between 1 and 100 inclusive', () => {
    for (let i = 0; i < 100; i++) {
      const id = service.gerarIdAleatorio();
      expect(Number.isInteger(id)).toBe(true);
      expect(id).toBeGreaterThanOrEqual(1);
      expect(id).toBeLessThanOrEqual(100);
    }
  });

  it('should request PokeAPI endpoint for a specific ID', () => {
    const mockPokemon: PokemonResponse = {
      id: 25,
      name: 'pikachu',
      weight: 60,
      sprites: {
        front_default:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      },
    };

    let response: PokemonResponse | undefined;
    service.buscarPokemonPorId(25).subscribe((data) => {
      response = data;
    });

    const req = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/25');
    expect(req.request.method).toBe('GET');
    req.flush(mockPokemon);

    expect(response).toEqual(mockPokemon);
  });

  it('should call PokeAPI using a random ID between 1 and 100', () => {
    const mockPokemon: PokemonResponse = {
      id: 6,
      name: 'charizard',
      weight: 905,
      sprites: {
        front_default:
          'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',
      },
    };

    let response: PokemonResponse | undefined;
    service.buscarPokemonAleatorio().subscribe((data) => {
      response = data;
    });

    const req = httpMock.expectOne((request) =>
      /^https:\/\/pokeapi\.co\/api\/v2\/pokemon\/([1-9][0-9]?|100)$/.test(
        request.url
      )
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockPokemon);

    expect(response).toEqual(mockPokemon);
  });
});
