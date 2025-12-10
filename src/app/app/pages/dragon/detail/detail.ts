import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DragonBallApiService } from '@app/app/services/dragon-ball-api';
import { DragonCharacter } from '@app/app/models/dragon.model';

@Component({
  selector: 'app-dragon-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail.html',
  styleUrl: './detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DragonDetailComponent {

  private api = inject(DragonBallApiService);
  private route = inject(ActivatedRoute);

  /** Signal para auto render en zoneless */
  character = signal<DragonCharacter | null>(null);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getCharacter(id).subscribe(res => {
      this.character.set(res);
    });
  }
}
