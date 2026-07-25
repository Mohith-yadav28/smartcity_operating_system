import {
  LayoutDashboard,
  TrafficCone,
  Droplets,
  ShieldCheck,
  Hospital,
  Zap,
  Settings
} from "lucide-react";

import { Link } from "react-router-dom";


function Sidebar() {


  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/"
    },
    {
      name: "Traffic Management",
      icon: TrafficCone,
      path: "/traffic"
    },
    {
      name: "Water Monitoring",
      icon: Droplets,
      path: "/water"
    },
    {
      name: "Public Safety",
      icon: ShieldCheck,
      path: "/safety"
    },
    {
      name: "Healthcare",
      icon: Hospital,
      path: "/healthcare"
    },
    {
      name: "Energy",
      icon: Zap,
      path: "/energy"
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/settings"
    },
  ];


  return (

    <aside className="w-64 min-h-screen bg-green-900 text-white p-6">


      <h1 className="text-2xl font-bold mb-8">
        SmartCity
      </h1>


      <div className="space-y-3">


        {menuItems.map((item) => {


          const Icon = item.icon;


          return (

            <Link
              key={item.name}
              to={item.path}
              className="
                flex items-center gap-3 
                p-3 rounded-lg 
                hover:bg-green-700 
                cursor-pointer
                transition
              "
            >

              <Icon size={22} />

              <span>
                {item.name}
              </span>


            </Link>

          );


        })}


      </div>


    </aside>

  );
}


export default Sidebar;