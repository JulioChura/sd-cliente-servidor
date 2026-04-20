import React from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import Home from "@/components/Home";
import AboutUs from "@/components/AboutUs";
import NotFound from "@/components/NotFound";
import Login from "@/components/Login";
import ForgotPassword from "@/components/ForgotPassword";
import ResetPassword from "@/components/ResetPassword";
import Register from "@/components/Register";
import Welcome from "@/components/Welcome";

const PublicRoutes = () => {
  const isAuthenticated = !!localStorage.getItem('token');
  return (
    <Switch>
      <Route exact path="/login" render={() => isAuthenticated ? <Redirect to="/welcome" /> : <Login />} />
      <Route exact path="/register" render={() => isAuthenticated ? <Redirect to="/welcome" /> : <Register />} />
      <Route exact path="/forgot-password" component={ForgotPassword} />
      <Route exact path="/reset-password" component={ResetPassword} />
      <Route render={() => isAuthenticated ? <Redirect to="/welcome" /> : <Redirect to="/login" />} />
    </Switch>
  );
};

const PrivateRoutes = () => {
  const isAuthenticated = !!localStorage.getItem('token');
  return (
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/about-us" render={() => isAuthenticated ? <AboutUs /> : <Redirect to="/login" />} />
      <Route exact path="/welcome" render={() => isAuthenticated ? <Welcome /> : <Redirect to="/login" />} />
      <Route component={NotFound} />
    </Switch>
  );
};

export { PublicRoutes, PrivateRoutes };
