import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = "580ba05345d3e678759d2f2c40091697";

export default function Detail() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);
    const [trailer, setTrailer] = useState(null);

    useEffect(() => {

        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
            .then(res => res.json())
            .then(data => setMovie(data));

        fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`)
            .then(res => res.json())
            .then(data => {
                const trailerData =
                    data.results.find(
                        vid => vid.type === "Trailer" && vid.site === "YouTube"
                    ) ||
                    data.results.find(
                        vid => vid.site === "YouTube"
                    );
                setTrailer(trailerData);
            });

    }, [id]);

    if (!movie) return <p className="text-light">Loading...</p>;

    return (
        <div className="text-light">
            <div className="row">
                <div className="col-md-4">
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        className="img-fluid rounded"
                    />
                </div>

                <div className="col-md-8">
                    <h2>{movie.title}</h2>
                    <p className="text-warning">⭐ {movie.vote_average}</p>
                    <p>{movie.overview}</p>

                    {/* 🎬 TRAILER */}
                    {trailer ? (
                        <div className="mt-4">
                            <h4>🎬 Trailer</h4>
                            <div className="ratio ratio-16x9">
                                <iframe
                                    src={`https://www.youtube.com/embed/${trailer.key}`}
                                    title="Trailer"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    ) : (
                        <p className="mt-3">Trailer tidak tersedia</p>
                    )}

                    <Link to="/" className="btn btn-secondary mt-3">
                        Kembali
                    </Link>
                </div>
            </div>
        </div>
    );
}