export interface DragonCharacter {
  id: number | string;
  name: string;
  description?: string;
  race?: string;
  gender?: string;
  ki?: number | string;
  maxKi?: number | string;
  image?: string;
  // otros campos según la API
}
