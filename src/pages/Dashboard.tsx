import Sidebar from "../components/sidebar/Sidebar";
import Navbar from "../components/navbar/Navbar";
import KpiCards from "../components/cards/KpiCards";

import TrafficChart from "../components/charts/TrafficChart";
import WaterChart from "../components/charts/WaterChart";

import ServiceStatus from "../components/dashboard/ServiceStatus";
import CityMap from "../components/dashboard/CityMap";


import LiveAlerts from "../components/dashboard/LiveAlerts";

import EnergyMonitor from "../components/dashboard/EnergyMonitor";

import AnalyticsOverview from "../components/dashboard/AnalyticsOverview";

import SystemStatus from "../components/dashboard/SystemStatus";


function Dashboard() {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <Sidebar />


      {/* Main Content */}
      <main className="flex-1 p-8 bg-gray-100">

        <Navbar />


        {/* Header */}
        <div className="mt-6">
          <h1 className="text-4xl font-bold text-green-700">
            Smart City Operating System
          </h1>

          <p className="text-gray-500 mt-2">
            One City. One Platform. Smarter Tomorrow.
          </p>
        </div>


        {/* KPI Section */}
        <section className="mt-8">
          <KpiCards />
        </section>


        {/* Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          <TrafficChart />

          <WaterChart />

        </section>


        {/* Services + Map Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">


          <ServiceStatus />

          <CityMap />

        </section>

        <section className="mt-8">
            <LiveAlerts />
            </section>

        <section className="mt-8">
            <EnergyMonitor />
            </section>



        <section className="mt-8">
            <AnalyticsOverview />
            </section>

        <section className="mt-8">
            <SystemStatus />
            </section>
 


        

  




  



      </main>

    </div>
  );
}


export default Dashboard;