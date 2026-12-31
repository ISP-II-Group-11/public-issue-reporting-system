import Sidebar from "../components/Sidebar";
import "../components/Sidebar.css";

export default function Dashboard() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "24px" }}>
        <h1 className="p-8 text-2xl font-bold">Login successful</h1>
      </main>
    </div>
  );
}