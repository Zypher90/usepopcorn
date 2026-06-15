import {useState} from "react";
import SearchItem from "./SearchItem.jsx";
import Summary from "./Summary.jsx";
import WatchedItem from "./WatchedItem.jsx";

let average = (arr) => {
    return arr.reduce((acc, current, i, arr) => acc + current / arr.length, 0)
}

export default function Main({movies, watched}) {
    let [isOpen1, setIsOpen1] = useState(true);
    let [isOpen2, setIsOpen2] = useState(true);


    let avgRating = average(watched.map(movie => movie.imdbRating));
    let avgUserRating = average(watched.map(movie => movie.userRating));
    let totalRuntime = watched.map(movie=>movie.runtime).reduce((acc, current) => {return acc+current}, 0)
    let totalWatched = watched.length;

    return (
        <div className="main">
            <div className="box">
                <button className="toggle-btn" onClick={()=>setIsOpen1(x=>!x)}>
                    {isOpen1?"-":"+"}
                </button>
                {isOpen1 &&
                    <ul className="list">
                        {movies.map((item, index) => (
                            <SearchItem key={index} movie={item} />
                            ))}
                    </ul>
                }

            </div>
            <div className="box">
                <button className="toggle-btn" onClick={() => setIsOpen2(x=>!x)}>
                    {isOpen2?"-":"+"}
                </button>
                {isOpen2 && (
                    <>
                        <Summary totalRuntime={totalRuntime} avgRating={avgRating} avgUserRating={avgUserRating} totalWatched={totalWatched} />
                        <ul className="watched-list">
                            {watched.map((item, index) => (
                                <WatchedItem movie={item} key={index} />
                            ))}
                        </ul>
                    </>
                    )}
            </div>
        </div>
    )
}