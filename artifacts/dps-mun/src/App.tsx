import React, { useEffect } from "react";
import { Switch, Route, Redirect, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { registrationAvailability } from "@workspace/api-zod";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LogoIntro from "@/components/layout/LogoIntro";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Events from "@/pages/Events";
import TheForum from "@/pages/TheForum";
import FutureMUN from "@/pages/FutureMUN";
import Achievements from "@/pages/Achievements";
import Resources from "@/pages/Resources";
import Articles from "@/pages/Articles";
import Register from "@/pages/Register";
import RegisterForum from "@/pages/RegisterForum";
import RegisterIntraMUN from "@/pages/RegisterIntraMUN";
import RegisterSynthesis from "@/pages/RegisterSynthesis";
import RegisterPolicyX from "@/pages/RegisterPolicyX";
import { FutureMUNRegistrationForm, FutureMUNRegistrationIntro } from "@/pages/RegisterFutureMUN";
import Team from "@/pages/Team";
import Contact from "@/pages/Contact";
import Admin from "@/pages/Admin";
import AdminLogin from "@/pages/AdminLogin";

const queryClient = new QueryClient();

// Match the registration route family before any of the original Forum pages can mount.
const forumRegistrationPath = /^\/+(?:(?:register\/+)?forum|register\/+(?:intra-?mun|synthesis|policy-?x))(?:\/|$)/i;

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 relative">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/events" component={Events} />
          <Route path="/events/the-forum" component={TheForum} />
          <Route path="/events/future-mun" component={FutureMUN} />
          <Route path="/achievements" component={Achievements} />
          <Route path="/resources" component={Resources} />
          <Route path="/articles" component={Articles} />
          <Route path="/register" component={Register} />
          {!registrationAvailability.forum.registrationOpen && (
            <Route path={forumRegistrationPath}>
              <Redirect to="/register?forum=closed" replace />
            </Route>
          )}
          <Route path="/register/forum" component={RegisterForum} />
          <Route path="/register/forum/intramun" component={RegisterIntraMUN} />
          <Route path="/register/forum/synthesis" component={RegisterSynthesis} />
          <Route path="/register/forum/policyx" component={RegisterPolicyX} />
          <Route path="/register/future-mun" component={FutureMUNRegistrationIntro} />
          <Route path="/register/future-mun/individual" component={FutureMUNRegistrationForm} />
          <Route path="/team" component={Team} />
          <Route path="/contact" component={Contact} />
          <Route path="/admin/login" component={AdminLogin} />
          <Route path="/admin" component={Admin} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LogoIntro />
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
