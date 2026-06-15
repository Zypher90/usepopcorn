export default function Summary({avgRating, totalRuntime, avgUserRating, totalWatched}) {
    return <div className="summary">
        <h3>Movies you watched</h3>
        <span>#️⃣{totalWatched}</span>
        <span>⭐️{avgRating}</span>
        <span>🌟{avgUserRating}</span>
        <span>⏳{totalRuntime}</span>
    </div>
}