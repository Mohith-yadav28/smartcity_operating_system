import { motion } from "framer-motion";
import {
  Zap,
  BatteryCharging,
  Sun,
  Factory
} from "lucide-react";


function EnergyMonitor() {

  const energyData = [
    {
      title: "Total Consumption",
      value: "84 MW",
      icon: Zap,
    },
    {
      title: "Renewable Energy",
      value: "42%",
      icon: Sun,
    },
    {
      title: "Grid Status",
      value: "Stable",
      icon: BatteryCharging,
    },
    {
      title: "Industrial Usage",
      value: "35 MW",
      icon: Factory,
    },
  ];


  return (

    <motion.div

      initial={{ opacity: 0, y: 30 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.6 }}

      className="bg-white rounded-xl shadow p-6"

    >

      <div className="flex items-center gap-3 mb-5">

        <Zap
          className="text-yellow-500"
          size={28}
        />

        <h2 className="text-xl font-bold text-gray-700">
          Energy Monitoring
        </h2>

      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


        {energyData.map((item, index) => {

          const Icon = item.icon;


          return (

            <motion.div

              key={index}

              whileHover={{ scale: 1.05 }}

              className="bg-gray-100 p-4 rounded-lg flex items-center gap-4"

            >

              <Icon
                size={30}
                className="text-green-700"
              />

              <div>

                <p className="text-gray-500">
                  {item.title}
                </p>

                <h3 className="text-2xl font-bold">
                  {item.value}
                </h3>

              </div>


            </motion.div>

          );

        })}


      </div>


    </motion.div>

  );
}


export default EnergyMonitor;