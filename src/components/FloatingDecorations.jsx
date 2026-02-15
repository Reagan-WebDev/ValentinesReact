function FloatingDecorations() {
  return (
    <div className="decorations">
      {/* Hearts */}
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={"heart-" + i}
          className="heart"
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 6 + Math.random() * 8 + "s",
            fontSize: 15 + Math.random() * 25 + "px"
          }}
        >
          ❤️
        </span>
      ))}

      {/* Balloons */}
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={"balloon-" + i}
          className="balloon"
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 8 + Math.random() * 10 + "s",
            fontSize: 25 + Math.random() * 30 + "px"
          }}
        >
          🎈
        </span>
      ))}
    </div>
  );
}

export default FloatingDecorations;
