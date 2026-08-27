import { AnimalDefinition } from '../types';
import { WILD_ANIMALS } from './animalsWild';
import { FARM_AND_PET_ANIMALS } from './animalsFarmPets';
import { FOREST_EXOTIC_ANIMALS } from './animalsForestExotic';
import { SPECIAL_ANIMALS } from './animalsSpecial';

const ALL_ANIMALS_UNORDERED: AnimalDefinition[] = [
  ...WILD_ANIMALS,
  ...FARM_AND_PET_ANIMALS,
  ...FOREST_EXOTIC_ANIMALS,
  ...SPECIAL_ANIMALS,
];

// Strictly ordered by Page Number (Page 4 to 33)
export const ANIMALS: AnimalDefinition[] = ALL_ANIMALS_UNORDERED.sort(
  (a, b) => a.pageNumber - b.pageNumber
);

export const ANIMAL_MAP = new Map<string, AnimalDefinition>(
  ANIMALS.map((a) => [a.id, a])
);

export const ANIMAL_PAGE_MAP = new Map<number, AnimalDefinition>(
  ANIMALS.map((a) => [a.pageNumber, a])
);

export function getAnimalByPage(pageNumber: number): AnimalDefinition | undefined {
  return ANIMAL_PAGE_MAP.get(pageNumber);
}

export function getAnimalById(id: string): AnimalDefinition | undefined {
  return ANIMAL_MAP.get(id);
}
