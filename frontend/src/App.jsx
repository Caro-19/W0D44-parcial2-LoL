import Navbar from "./components/common/Navbar";
import AppRouter from "./router/AppRouter";

function App() {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <AppRouter />
      </main>
    </>
  );
}

export default App;
