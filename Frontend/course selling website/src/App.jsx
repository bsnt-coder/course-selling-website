import { ClickToComponent } from "click-to-react-component";
import AppRoutes from "./routes/AppRoutes.jsx";

export default function App() {
  return (
    <>
      <AppRoutes />
      {import.meta.env.DEV && <ClickToComponent editor="vscode" />}
    </>
  );
}
