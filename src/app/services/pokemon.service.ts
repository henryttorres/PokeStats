import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PokemonSprites {
  front_default: string | null;
}

export interface PokemonResponse {
  id: number;
  name: string;
  weight: number;
  sprites: PokemonSprites;
}

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  gerarIdAleatorio(): number {
    return Math.floor(Math.random() * 100) + 1;
  }

  buscarPokemonPorId(id: number): Observable<PokemonResponse> {
    return this.http.get<PokemonResponse>(`${this.apiUrl}/${id}`);
  }

  buscarPokemonAleatorio(): Observable<PokemonResponse> {
    const id = this.gerarIdAleatorio();
    return this.buscarPokemonPorId(id);
  }
}
