import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RickAndMortyApiService } from '@app/app/services/rick-and-morty-api';
import { RickCharacter } from '@app/app/models/rick.model';

@Component({
  selector: 'app-rick-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list.html',
  styleUrl: './list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RickListComponent {

  private api = inject(RickAndMortyApiService);

  characters = signal<RickCharacter[]>([]);

  constructor() {
    this.api.getCharacters().subscribe(res => {
      this.characters.set(res.results);
    });
  }
}
