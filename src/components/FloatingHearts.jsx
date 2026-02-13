function FloatingHearts() {
  return (
    <div className="hearts">
      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 5 + Math.random() * 10 + "s",
            fontSize: 15 + Math.random() * 20 + "px"
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}

export default FloatingHearts;
