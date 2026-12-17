import { Outlet } from "react-router-dom";
import "./MainContent.css";

export default function MainContent() {
  return (
    <main className="main-content">
      <Outlet />
    </main>
  );
}
