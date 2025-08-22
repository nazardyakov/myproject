export default function Header() {
  const now = new Date();

  return (
    <header
      style={{
        width: "100vw",
        height: "100vh",
        backgroundImage: "url('https://cdn.pixabay.com/photo/2022/12/01/04/42/man-7628305_1280.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between", // верх-низ
        padding: "20px",
        boxSizing: "border-box"
      }}
    >
      {/* Верхняя панель */}
      <div className="top" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <h3>Result University</h3>
        <span className="time">Time: {now.toLocaleTimeString()}</span>
      </div>

      {/* Нижний текст */}
      <h1 className="title" style={{ margin: 0 }}>
        Hello
      </h1>
    </header>
  );
}