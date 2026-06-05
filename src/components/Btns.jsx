const Btns = ({ onReset }) => {
  return (
    <>
      <div className="d-flex flex-column flex-md-row gap-3 justify-content-center mt-5">
       
        <button 
          className="btn btn-outline-light btn-lg px-5 rounded-pill fw-semibold shadow-sm"
          onClick={onReset}
        >
          Reset
        </button>
        
      </div>
    </>
  );
};

export default Btns;
