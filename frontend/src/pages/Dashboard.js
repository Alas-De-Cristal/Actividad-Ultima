import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={() => navigate("/products")}>Gestión de Productos</button>
      <button onClick={() => navigate("/history")}>Historial de Movimientos</button>
    </div>
  );
}
export default Dashboard;
