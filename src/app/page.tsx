
"use client";

import { useState } from "react";

const movies = [
  { id: 1, name: "인터스텔라", genre: "SF", year: 2014, emoji: "🚀" },
  { id: 2, name: "인셉션", genre: "SF", year: 2010, emoji: "🌀" },
  { id: 3, name: "마션", genre: "SF", year: 2015, emoji: "🪐" },
  { id: 4, name: "기생충", genre: "드라마", year: 2019, emoji: "🏠" },
  { id: 5, name: "헤어질 결심", genre: "드라마", year: 2022, emoji: "🌊" },
  { id: 6, name: "라라랜드", genre: "로맨스", year: 2016, emoji: "🎹" },
  { id: 7, name: "어바웃 타임", genre: "로맨스", year: 2013, emoji: "⏰" },
  { id: 8, name: "너의 이름은", genre: "애니메이션", year: 2016, emoji: "🌠" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("전체");
  const [liked, setLiked] = useState<number[]>([]);
  const [watched, setWatched] = useState<number[]>([]);

  const filteredMovies = movies.filter((movie) => {
    const searchCheck = movie.name.includes(search);
    const genreCheck = genre === "전체" || movie.genre === genre;
    return searchCheck && genreCheck;
  });

  function likeMovie(id: number) {
    if (liked.includes(id)) {
      setLiked(liked.filter((item) => item !== id));
    } else {
      setLiked([...liked, id]);
    }
  }

  function watchMovie(id: number) {
    if (watched.includes(id)) {
      setWatched(watched.filter((item) => item !== id));
    } else {
      setWatched([...watched, id]);
    }
  }

  return (
    <main className="container">
      <h1>🎬 나의 영화 기록장</h1>
      <p>내가 좋아하는 영화를 기록해 보세요!</p>

      <div className="summary">
        전체 영화 {movies.length}개 · 감상 완료 {watched.length}개 · 찜 {liked.length}개
      </div>
      <div className="menu">
  <a href="/">홈</a>
  <a href="/wishlist">찜 목록</a>
  <a href="/watched">감상 기록</a>
  <a href="/about">소개</a>
</div>

      <input
        className="search"
        type="text"
        placeholder="영화 제목 검색하기"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="tabs">
        {["전체", "SF", "드라마", "로맨스", "애니메이션"].map((item) => (
          <button
            key={item}
            className={genre === item ? "active" : ""}
            onClick={() => setGenre(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <h2>영화 목록 ({filteredMovies.length})</h2>

      <div className="movie-list">
        {filteredMovies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <h3>{movie.emoji} {movie.name}</h3>
            <p>{movie.genre} · {movie.year}년</p>

            <button onClick={() => likeMovie(movie.id)}>
              {liked.includes(movie.id) ? "❤️ 찜 취소" : "♡ 찜하기"}
            </button>

            <button onClick={() => watchMovie(movie.id)}>
              {watched.includes(movie.id) ? "✓ 감상 완료" : "📖 감상하기"}
            </button>
          </div>
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <p className="empty">검색 결과가 없습니다.</p>
      )}
    </main>
  );
}
