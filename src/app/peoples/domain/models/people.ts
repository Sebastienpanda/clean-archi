type Genre = "male" | "female" | "none"

export interface People {
    id: string;
    name: string;
    height: number;
    mass: number;
    birth_year: string;
    hair_color: string;
    skin_color: string;
    eye_color: string;
    gender: Genre;
    url: string;
    films: string[];
    homeworld: string;
    species: string[];
    vehicles: string[];
    starships: string[];
}
