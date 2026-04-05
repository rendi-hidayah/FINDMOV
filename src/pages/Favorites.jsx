import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = "580ba05345d3e678759d2f2c40091697";

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [trailer, setTrailer] = useState(null);

    // 🔄 ambil dari localStorage
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("favorites")) || [];
        setFavorites(data);
    }, []);

    // ❤️ toggle favorite (hapus)
    const toggleFavorite = (movie) => {
        const updated = favorites.filter(f => f.id !== movie.id);
        setFavorites(updated);
        localStorage.setItem("favorites", JSON.stringify(updated));
    };

    // 🎬 trailer
    const openTrailer = (movie) => {
        setSelectedMovie(movie);

        fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`)
            .then(res => res.json())
            .then(data => {
                const vid = data.results.find(v => v.site === "YouTube");
                setTrailer(vid);
            });
    };

    return (
        <div style={{ padding: "20px", color: "white" }}>

            <h2 style={{ color: "#ff7a00" }}>❤️ Favorite Movies</h2>

            {/* ❌ EMPTY */}
            {favorites.length === 0 && (
                <h5 style={{ color: "white" }}>Belum ada film favorit 😢</h5>
            )}

            {/* 🎬 LIST */}
            <div className="row mt-3">
                {favorites.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        toggleFavorite={toggleFavorite}
                        isFavorite={true}
                        openTrailer={openTrailer}
                    />
                ))}
            </div>

            {/* 🎬 MODAL */}
            {selectedMovie && trailer && (
                <div
                    className="modal-bg"
                    onClick={() => {
                        setSelectedMovie(null);
                        setTrailer(null);
                    }}
                >
                    <iframe
                        width="800"
                        height="400"
                        src={`https://www.youtube.com/embed/${trailer.key}`}
                        allowFullScreen
                    ></iframe>
                </div>
            )}
        </div>
    );
}