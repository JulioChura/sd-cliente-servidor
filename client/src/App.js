import { BrowserRouter, Switch, Route } from "react-router-dom";
import { PublicRoutes, PrivateRoutes } from "@/Routes";
import React from "react";
const App = () => {
  return (
    <BrowserRouter>
      <Switch>
        {/* Rutas públicas */}
        <Route path={["/login", "/register", "/forgot-password", "/reset-password"]}>
          <PublicRoutes />
        </Route>

        {/* Rutas privadas */}
        <Route path="/">
          <PrivateRoutes />
        </Route>
      </Switch>
    </BrowserRouter>
  );
};

export default App;