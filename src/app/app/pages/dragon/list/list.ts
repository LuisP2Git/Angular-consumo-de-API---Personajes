import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DragonBallApiService } from '@app/app/services/dragon-ball-api';
import { DragonCharacter } from '@app/app/models/dragon.model';

@Component({
  selector: 'app-dragon-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list.html',
  styleUrl: './list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DragonListComponent {

  private api = inject(DragonBallApiService);

  characters = signal<DragonCharacter[]>([]);

  constructor() {
    this.api.getCharacters().subscribe(res => {
      this.characters.set(res.items);
    });
  }
}
