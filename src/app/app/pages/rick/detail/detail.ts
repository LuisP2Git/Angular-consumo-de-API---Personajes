import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { RickAndMortyApiService } from '@app/app/services/rick-and-morty-api';
import { RickCharacter } from '@app/app/models/rick.model';

@Component({
  selector: 'app-rick-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail.html',
  styleUrl: './detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RickDetailComponent {

  private api = inject(RickAndMortyApiService);
  private route = inject(ActivatedRoute);

  character = signal<RickCharacter | null>(null);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getCharacter(id).subscribe(res => {
      this.character.set(res);
    });
  }
}
