import { ChangeDetectorRef, Component } from '@angular/core';
import { PokemonResponse, PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  pokemon: PokemonResponse | null = null;
  pesoKg: number | null = null;
  carregando = false;
  erroMensagem = '';

  constructor(
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) {}

  buscarPokemon(): void {
    this.carregando = true;
    this.erroMensagem = '';
    this.cdr.markForCheck();

    this.pokemonService.buscarPokemonAleatorio().subscribe({
      next: (dados) => {
        this.pokemon = dados;
        this.pesoKg = dados.weight / 10;
        this.carregando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.pokemon = null;
        this.pesoKg = null;
        this.carregando = false;
        this.erroMensagem =
          'Não foi possível consultar a PokéAPI no momento. Verifique sua conexão e tente novamente.';
        this.cdr.markForCheck();
      },
    });
  }
}
