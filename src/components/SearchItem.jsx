export default function SearchItem({movie}) {
    return <li>
        <img src={movie.Poster} alt={movie.Title}/>
        <h3>{movie.Title}</h3>
        <p>
            Released in : <strong>{movie.Year}</strong>
        </p>
    </li>
}