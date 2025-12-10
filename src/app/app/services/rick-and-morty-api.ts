import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RickCharacter } from '@app/app/models/rick.model';

@Injectable({
  providedIn: 'root'
})
export class RickAndMortyApiService {

  private http = inject(HttpClient);
  private baseUrl = 'https://rickandmortyapi.com/api/character';

  getCharacters() {
    return this.http.get<{ results: RickCharacter[] }>(this.baseUrl);
  }

  getCharacter(id: number) {
    return this.http.get<RickCharacter>(`${this.baseUrl}/${id}`);
  }
}
