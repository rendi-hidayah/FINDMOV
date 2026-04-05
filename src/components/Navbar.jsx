import { useNavigate } from "react-router-dom";

export default function Navbar({ search, setSearch }) {
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === "Enter") {
            navigate("/"); // balik ke home biar muncul hasil
        }
    };

    return (
        <div
            className="d-flex justify-content-between align-items-center px-4 py-2"
            style={{ background: "#0b0b0b" }}
        >
            {/* LOGO */}
            <h4 style={{ color: "#ff7a00" }}>FINDMOV</h4>

            {/* SEARCH */}
            <input
                type="text"
                placeholder="Cari film..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearch}
                style={{
                    width: "400px",
                    padding: "8px",
                    borderRadius: "8px",
                    border: "1px solid #333",
                    background: "#141414",
                    color: "white"
                }}
            />

            {/* FAVORITE */}
            <button
                className="btn btn-outline-light"
                onClick={() => navigate("/favorites")}
            >
                ❤️ Favorite
            </button>
        </div>
    );
}