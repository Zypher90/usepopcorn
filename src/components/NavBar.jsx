import {useState} from "react";
import debounce from "debounce";

const URL = `http://www.omdbapi.com/?apikey=948264aa&s=`


export default function NavBar({movies, setMovies}) {
    let [query, setQuery] = useState("");

    let handleSearch = (searchQuery) => {
        fetch(`${URL}${searchQuery}`)
            .then(res => res.json())
            .then(data => setMovies(data.Search));
    }

    return (
        <div className="navbar">
            <div className="logo">
                <span>🍿</span>
                <h1>usePopcorn</h1>
            </div>
            <input type="text" placeholder="Type here to search..." value={query}
                   onChange={(e) => setQuery(e.target.value)}
                   onKeyDown={(e) => {
                       if(e.key === "Enter") {
                           handleSearch(query);
                       }
                   }}
            />
            <div className="results">
                Found <strong>{movies.length}</strong> results
            </div>
        </div>
    )
}