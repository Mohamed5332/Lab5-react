"use client";

import { useState } from "react";

type Movie = {
  id: number;
  name: string;
  comment: string;
  rating: number;
};

export default function Page() {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(1);
  const [movies, setMovies] = useState<Movie[]>([]);

  // add movie
  function addMovie() {
    if (name === "" || comment === "") return;

    const newMovie: Movie = {
      id: Date.now(),
      name: name,
      comment: comment,
      rating: rating
    };

    setMovies([...movies, newMovie]);

    // reset
    setName("");
    setComment("");
    setRating(1);
  }

  // delete movie
  function deleteMovie(id: number) {
    const newList = movies.filter((movie) => movie.id !== id);
    setMovies(newList);
  }

  // convert rating to stars ⭐
  function renderStars(num: number) {
    return "⭐".repeat(num);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎬 Movies Watch List</h2>

      {/* inputs */}
      <input
        type="text"
        placeholder="Movie name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <br /><br />

      {/* rating */}
      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
      >
        <option value={1}>1 ⭐</option>
        <option value={2}>2 ⭐⭐</option>
        <option value={3}>3 ⭐⭐⭐</option>
        <option value={4}>4 ⭐⭐⭐⭐</option>
        <option value={5}>5 ⭐⭐⭐⭐⭐</option>
      </select>

      <br /><br />

      <button onClick={addMovie}>Add Movie</button>

      <hr />

      {/* list */}
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            🎬 <b>{movie.name}</b>
            <br />
            💬 {movie.comment}
            <br />
            ⭐ Rating: {renderStars(movie.rating)}
            <br />
            <button onClick={() => deleteMovie(movie.id)}>
              Delete ❌
            </button>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}