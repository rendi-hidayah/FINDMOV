import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";

const API_KEY = "580ba05345d3e678759d2f2c40091697";

export default function Home({ search }) {
    const [movies, setMovies] = useState([]);
    const [category, setCategory] = useState("popular");
    const [page, setPage] = useState(1);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [loading, setLoading] = useState(true);

    // ❤️ FAVORITE
    const [favorites, setFavorites] = useState(
        JSON.parse(localStorage.getItem("favorites")) || []
    );

    // 🎬 MODAL
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [trailer, setTrailer] = useState(null);

    const loader = useRef(null);
    const navigate = useNavigate();

    // 🔄 FETCH DATA (kategori)
    useEffect(() => {
        // kalau lagi search → jangan fetch kategori
        if (search) return;

        setLoading(true);

        fetch(`https://api.themoviedb.org/3/movie/${category}?api_key=${API_KEY}&page=${page}`)
            .then(res => res.json())
            .then(data => {
                if (page === 1) {
                    setMovies(data.results || []);
                } else {
                    setMovies(prev => [...prev, ...(data.results || [])]);
                }
                setLoading(false);
            });
    }, [category, page, search]);

    // 🔄 RESET CATEGORY
    useEffect(() => {
        setPage(1);
        setCurrentIndex(0);
    }, [category]);

    // 🎞️ AUTO SLIDE
    useEffect(() => {
        if (movies.length === 0 || isHovered) return;

        const interval = setInterval(() => {
            setCurrentIndex(prev =>
                prev === movies.length - 1 ? 0 : prev + 1
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [movies, isHovered]);

    // 🔥 INFINITE SCROLL (disable saat search)
    useEffect(() => {
        if (search) return;

        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                setPage(prev => prev + 1);
            }
        });

        if (loader.current) observer.observe(loader.current);

        return () => observer.disconnect();
    }, [search]);

    // ❤️ SAVE FAVORITE
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (movie) => {
        const exist = favorites.find(f => f.id === movie.id);
        if (exist) {
            setFavorites(favorites.filter(f => f.id !== movie.id));
        } else {
            setFavorites([...favorites, movie]);
        }
    };

    // 🔍 SEARCH REALTIME (dari Navbar)
    useEffect(() => {
        if (!search) return;

        setLoading(true);

        const delay = setTimeout(() => {
            fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${search}`)
                .then(res => res.json())
                .then(data => {
                    setMovies(data.results || []);
                    setPage(1);
                    setCurrentIndex(0);
                    setLoading(false);
                });
        }, 500);

        return () => clearTimeout(delay);
    }, [search]);

    // 🎬 TRAILER
    const openTrailer = (movie) => {
        setSelectedMovie(movie);

        fetch(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`)
            .then(res => res.json())
            .then(data => {
                const vid = data.results.find(v => v.site === "YouTube");
                setTrailer(vid);
            });
    };

    const bannerMovie = movies[currentIndex];

    return (
        <div style={{ padding: "20px" }}>

            {/* 📂 CATEGORY */}
            {!search && (
                <div className="mb-4 d-flex gap-2">
                    {["popular", "top_rated", "now_playing"].map(cat => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className="btn"
                            style={{
                                background: category === cat ? "#ff7a00" : "#141414",
                                color: "white"
                            }}
                        >
                            {cat.toUpperCase()}
                        </button>
                    ))}
                </div>
            )}

            {/* 🎞️ BANNER (hilang saat search) */}
            {!search && bannerMovie && (
                <div
                    className="banner mb-5"
                    style={{
                        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.95), rgba(0,0,0,0.3)), url(https://image.tmdb.org/t/p/original${bannerMovie.backdrop_path})`,
                    }}
                >
                    <h1 style={{
                        color: "white",
                        fontWeight: "bold",
                        textShadow: "0 2px 10px rgba(0,0,0,0.8)"
                    }}>
                        {bannerMovie.title}
                    </h1>

                    <div className="mt-3">
                        <button
                            className="btn me-2"
                            style={{ background: "#ff7a00", color: "white" }}
                            onClick={() => openTrailer(bannerMovie)}
                        >
                            ▶ Play
                        </button>

                        <button
                            className="btn btn-outline-light"
                            onClick={() => navigate(`/movie/${bannerMovie.id}`)}
                        >
                            ℹ Detail
                        </button>
                    </div>

                    <p className="mt-3" style={{ maxWidth: "500px", color: "#eee" }}>
                        {bannerMovie.overview}
                    </p>
                </div>
            )}

            {/* 🎬 LOADING */}
            {loading && (
                <div className="row">
                    {[...Array(8)].map((_, i) => (
                        <div className="col-md-3 mb-4" key={i}>
                            <div className="skeleton"></div>
                        </div>
                    ))}
                </div>
            )}

            {/* 🎬 EMPTY */}
            {!loading && movies.length === 0 && (
                <h5 className="text-center" style={{ color: "white" }}>
                    Film tidak ditemukan 😢
                </h5>
            )}

            {/* 🎬 LIST */}
            <div className="row">
                {movies.map(movie => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        toggleFavorite={toggleFavorite}
                        isFavorite={favorites.some(f => f.id === movie.id)}
                        openTrailer={openTrailer}
                    />
                ))}
            </div>

            {/* 🔥 SCROLL */}
            {!search && <div ref={loader} style={{ height: "50px" }}></div>}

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