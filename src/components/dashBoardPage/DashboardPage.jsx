import Header from "../header/Header";
import Footer from "../footer/Footer";
import TrainingDashboard from "../dashBoardContainer/TrainingDashboard";

export function DashboardPage() {
  return (
    <>
      <Header />
      <div className="container">
        <TrainingDashboard />
      </div>
      <Footer />
    </>
  );
}
