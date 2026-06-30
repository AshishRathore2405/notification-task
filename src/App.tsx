import { Router } from "./Router";

import { NotificationProvider } from "./context/NotificationContext";

function App() {
  return (
    <NotificationProvider>
      <Router />
    </NotificationProvider>
  );
}

export default App;
