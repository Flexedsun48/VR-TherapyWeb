import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Team } from "./components/Team";
import { Technology } from "./components/Technology";
import { Services } from "./components/Services";
import { ServiceAnxiety } from "./components/services/ServiceAnxiety";
import { ServicePhobia } from "./components/services/ServicePhobia";
import { ServicePTSD } from "./components/services/ServicePTSD";
import { ModuleHeights } from "./components/services/modules/ModuleHeights";
import { ModuleFlying } from "./components/services/modules/ModuleFlying";
import { ModuleSocial } from "./components/services/modules/ModuleSocial";
import { ModuleCombat } from "./components/services/modules/ModuleCombat";
import { Research } from "./components/Research";
import { Pricing } from "./components/Pricing";
import { Resources } from "./components/Resources";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "team", Component: Team },
      { path: "technology", Component: Technology },
      {
        path: "services",
        Component: Services
      },
      {
        path: "services/anxiety-treatment",
        Component: ServiceAnxiety
      },
      {
        path: "services/phobia-treatment",
        Component: ServicePhobia
      },
      {
        path: "services/ptsd-treatment",
        Component: ServicePTSD
      },
      {
        path: "services/phobia-treatment/heights",
        Component: ModuleHeights
      },
      {
        path: "services/phobia-treatment/flying",
        Component: ModuleFlying
      },
      {
        path: "services/anxiety-treatment/social",
        Component: ModuleSocial
      },
      {
        path: "services/ptsd-treatment/combat",
        Component: ModuleCombat
      },
      { path: "research", Component: Research },
      { path: "pricing", Component: Pricing },
      { path: "resources", Component: Resources },
      { path: "faq", Component: FAQ },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
