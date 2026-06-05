const Stats = ({ timeLeft = 60, wpm = 0, isTyping = false, wordCount = 0 }) => {
  
  
  return (
    <div className="row g-4 mb-4">
      <div className="col-md-4">
        <div className="bg-dark rounded-4 p-4 text-center h-100 shadow-sm">
          <h5 className="text-info mb-3">Time Left</h5>
          <h2 className="fw-bold display-6" style={{ color: "white", fontSize: "3rem" }}>
            {timeLeft}s
          </h2>
          <div className="mt-2 small text-muted">{isTyping ? "Typing..." : "Idle"}</div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="bg-dark rounded-4 p-4 text-center h-100 shadow-sm">
          <h5 className="text-warning mb-3">WPM</h5>
          <h2 className="fw-bold display-6" style={{ color: "white", fontSize: "3rem" }}>
            {wpm}
          </h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="bg-dark rounded-4 p-4 text-center h-100 shadow-sm">
          <h5 className="text-success mb-3">Words</h5>
          <h2 className="fw-bold display-6" style={{ color: "white", fontSize: "3rem" }}>
            {wordCount}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Stats;