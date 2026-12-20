import type { Place } from '../types';

interface PlaceCardProps {
    place: Place;
}

export function PlaceCard({ place }: PlaceCardProps){
    return (
        <article>
            {place.images[0] && <img src={place.images[0].url} alt={place.title} />}
            <h3>{place.title}</h3>
            <p>{place.location}</p>
            <p>{place.description}</p>
        </article>
    );
}