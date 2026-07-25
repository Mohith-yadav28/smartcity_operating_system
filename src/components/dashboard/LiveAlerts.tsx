import { motion } from "framer-motion";
import {
  AlertTriangle,
  Flame,
  Car,
  CloudRain
} from "lucide-react";


function LiveAlerts() {

  const alerts = [
    {
      title: "Heavy Traffic Detected",
      location: "MG Road Junction",
      icon: Car,
      level: "High",
    },
    {
      title: "Fire Emergency",
      location: "Industrial Area",
      icon: Flame,
      level: "Critical",
    },
    {
      title: "Air Quality Warning",
      location: "Central Zone",
      icon: CloudRain,
      level: "Medium",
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

        <AlertTriangle
          className="text-red-500"
          size={28}
        />

        <h2 className="text-xl font-bold text-gray-700">
          Live City Alerts
        </h2>

      </div>


      <div className="space-y-4">


        {alerts.map((alert, index) => {

          const Icon = alert.icon;

          return (

            <motion.div

              key={index}

              whileHover={{ scale: 1.03 }}

              className="flex items-center justify-between bg-gray-100 p-4 rounded-lg"

            >

              <div className="flex items-center gap-3">

                <Icon
                  size={25}
                  className="text-green-700"
                />

                <div>

                  <h3 className="font-semibold">
                    {alert.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {alert.location}
                  </p>

                </div>

              </div>


              <span className="text-red-600 font-bold">
                {alert.level}
              </span>


            </motion.div>

          );

        })}


      </div>


    </motion.div>

  );
}


export default LiveAlerts;