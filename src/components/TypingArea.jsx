const TypingArea = ({ typedText, onTextChange, onBlur, timeLeft = 60 }) => {
  const handleChange = (e) => {
    // prevent changes when time is up
    if (timeLeft === 0) return;
    onTextChange(e.target.value);
  };

  return (
    <>
      <div className="mb-4">
        <label className="form-label fs-5 fw-semibold mb-3">Start Typing</label>

        <textarea
          className="form-control bg-dark text-light border-0 rounded-4 p-4 fs-5 shadow-sm"
          rows="8"
          placeholder={timeLeft === 0 ? "Time's up" : "Start typing here to test your speed..."}
          value={typedText}
          onChange={handleChange}
          onBlur={onBlur}
          disabled={timeLeft === 0}
        />
      </div>

      <div className="text-light mt-3">
        {/* <strong>Live text:</strong> {typedText} */}
      </div>
    </>
  );
};

export default TypingArea;