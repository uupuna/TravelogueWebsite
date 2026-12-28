export interface PlaceImage {
    url: string;
    filename: string;
}

export interface Place {
    _id: string;
    title: string;
    description: string;
    location: string;
    images: PlaceImage[];
    author?: string;
}