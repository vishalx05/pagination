import { useEffect, useState } from "react";
import "./App.css";

const App = () => {
    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetch(
            `http://localhost:5500/api/v1/pagination/offset?limit=5&page=${page}`
        )
            .then((res) => res.json())
            .then(({ data, pagination }) => {
                setPosts(data);
                setPagination(pagination);
            });
    }, [page]);

    return (
        <div className="app">
            <div className="container">

                {/* Header */}
                <header className="header">
                    <div>
                        <span className="eyebrow">BLOG POSTS</span>
                        <h1>Latest Articles</h1>
                        <p>
                            Explore our latest articles and insights from
                            developers and technology enthusiasts.
                        </p>
                    </div>

                    {pagination && (
                        <div className="page-info">
                            <span>Page</span>
                            <strong>{page}</strong>
                            <span>of {pagination.totalPages}</span>
                        </div>
                    )}
                </header>

                {/* Posts */}
                <main className="posts">
                    {posts.map((post, idx) => (
                        <article className="post-card" key={post.id}>
                            <div className="post-number">
                                {String((page - 1) * 5 + idx + 1).padStart(2, "0")}
                            </div>

                            <div className="post-content">
                                <div className="post-meta">
                                    <span className="category">
                                        {post.category}
                                    </span>

                                    <span className="date">
                                        {new Date(
                                            post.createdAt
                                        ).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric",
                                        })}
                                    </span>
                                </div>

                                <h2>{post.title}</h2>

                                <p>{post.description}</p>

                                <div className="author">
                                    <div className="avatar">
                                        {post.author.charAt(0)}
                                    </div>

                                    <span>
                                        By <strong>{post.author}</strong>
                                    </span>
                                </div>
                            </div>

                            <button className="read-btn">
                                Read →
                            </button>
                        </article>
                    ))}
                </main>

                {/* Pagination */}
                {pagination && (
                    <div className="pagination-wrapper">

                        <button
                            className="pagination-arrow"
                            onClick={() =>
                                setPage((prev) => prev - 1)
                            }
                            disabled={!pagination.hasPrevPage}
                        >
                            ← <span>Prev</span>
                        </button>

                        <div className="page-numbers">
                            {Array.from(
                                { length: pagination.totalPages },
                                (_, i) => i + 1
                            ).map((num) => (
                                <button
                                    key={num}
                                    onClick={() => setPage(num)}
                                    className={
                                        page === num
                                            ? "page-number active"
                                            : "page-number"
                                    }
                                >
                                    {num}
                                </button>
                            ))}
                        </div>

                        <button
                            className="pagination-arrow"
                            onClick={() =>
                                setPage((prev) => prev + 1)
                            }
                            disabled={!pagination.hasNextPage}
                        >
                            <span>Next</span> →
                        </button>

                    </div>
                )}

                {/* Footer */}
                {pagination && (
                    <div className="pagination-summary">
                        Showing page <strong>{page}</strong> of{" "}
                        <strong>{pagination.totalPages}</strong>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;