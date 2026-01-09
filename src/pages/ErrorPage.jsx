export function ErrorPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        fontFamily: "Arial, sans-serif",
        color: "#fff",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "120px",
            margin: "0",
            fontWeight: "bold",
            letterSpacing: "5px",
          }}
        >
          404
        </h1>

        <h2
          style={{
            fontSize: "32px",
            margin: "10px 0",
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            fontSize: "18px",
            maxWidth: "480px",
            margin: "20px auto",
            lineHeight: "1.6",
            color: "#d1d5db",
          }}
        >
          Oops! The page you’re looking for doesn’t exist or has been moved.
        </p>

        <button
          onClick={() => window.location.href = "/"}
          style={{
            marginTop: "30px",
            padding: "12px 28px",
            fontSize: "16px",
            borderRadius: "30px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "#f59e0b",
            color: "#000",
            fontWeight: "600",
            transition: "0.3s",
          }}
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
}
