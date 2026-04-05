import { Link } from "react-router-dom";

export default function MovieCard({ movie, toggleFavorite, isFavorite, openTrailer }) {
    return (
        <div className="col-md-3 mb-4">
            <div className="movie-card position-relative">

                {/* 🎬 Poster */}
                <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    className="img-fluid rounded"
                    style={{ height: "350px", objectFit: "cover" }}
                />

                {/* ❤️ FAVORITE */}
                {toggleFavorite && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(movie);
                        }}
                        className="btn position-absolute top-0 end-0 m-2"
                        style={{ background: "#000000aa", color: "white" }}
                    >
                        {isFavorite ? "❤️" : "🤍"}
                    </button>
                )}

                {/* 🎯 OVERLAY */}
                <div className="overlay d-flex flex-column justify-content-center align-items-center">
                    <h6 className="text-center px-2">{movie.title}</h6>

                    {/* ⭐ RATING */}
                    <p style={{ fontSize: "12px", color: "#ccc" }}>
                        ⭐ {movie.vote_average}
                    </p>

                    {/* 🎬 PLAY */}
                    {openTrailer && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                openTrailer(movie);
                            }}
                            className="btn mt-2"
                            style={{ background: "#ff7a00", color: "white" }}
                        >
                            ▶ Play
                        </button>
                    )}

                    {/* 🔗 DETAIL */}
                    <Link
                        to={`/movie/${movie.id}`}
                        className="btn mt-2 btn-outline-light"
                    >
                        Detail
                    </Link>
                </div>

            </div>
        </div>
    );
}