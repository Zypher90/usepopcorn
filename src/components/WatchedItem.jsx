export default function WatchedItem({movie}) {
    return <li>
        <img src={movie.Poster} alt={movie.Title}/>
        <h3>{movie.Title}</h3>
        <p>
            <span>⭐️{movie.imdbRating}</span>
            <span>🌟{movie.userRating}</span>
            <span>⏳{movie.runtime}</span>
        </p>
    </li>
}