// import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import CardContainer from "./components/CardContainer";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="container-fluid min-vh-100 bg-dark text-light d-flex align-items-center justify-content-center py-5">
        <div className="row w-100 justify-content-center">
          <div className="col-lg-8">
            <div className="card bg-secondary border-0 shadow-lg rounded-4 overflow-hidden">
              <Header />
              <CardContainer />
            </div>

            <Footer />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;





