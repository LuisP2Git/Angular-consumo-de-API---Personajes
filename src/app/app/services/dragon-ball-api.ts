import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DragonCharacter } from '@app/app/models/dragon.model';

@Injectable({
  providedIn: 'root'
})
export class DragonBallApiService {

  private http = inject(HttpClient);
  private baseUrl = 'https://dragonball-api.com/api/characters';

  getCharacters() {
    return this.http.get<{ items: DragonCharacter[] }>(this.baseUrl);
  }

  getCharacter(id: number) {
    return this.http.get<DragonCharacter>(`${this.baseUrl}/${id}`);
  }
}
