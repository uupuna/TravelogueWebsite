import type { Place } from '../types';

interface PlaceCardProps {
    place: Place;
}

export function PlaceCard({ place }: PlaceCardProps){
    return (
        <article className="place-card">
            {place.images[0] && <img src={place.images[0].url} alt={place.title} />}
            <div className="place-card-body">
                <h3>{place.title}</h3>
                <p className="place-location">{place.location}</p>
                <p>{place.description}</p>
            </div>
        </article>
    );
}