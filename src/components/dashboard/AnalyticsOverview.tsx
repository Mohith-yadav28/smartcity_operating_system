import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Car,
  Droplets
} from "lucide-react";


function AnalyticsOverview() {

  const analytics = [
    {
      title: "Traffic Efficiency",
      value: "87%",
      icon: Car,
    },
    {
      title: "Citizen Activity",
      value: "92%",
      icon: Users,
    },
    {
      title: "Water Saving",
      value: "76%",
      icon: Droplets,
    },
    {
      title: "Overall Growth",
      value: "+18%",
      icon: TrendingUp,
    },
  ];


  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow p-6 mt-8"
    >

      <h2 className="text-xl font-bold text-gray-700 mb-5">
        Smart City Analytics
      </h2>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

        {analytics.map((item, index) => {

          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-gray-100 rounded-lg p-5"
            >

              <Icon
                size={30}
                className="text-green-700"
              />

              <h3 className="text-gray-500 mt-3">
                {item.title}
              </h3>

              <p className="text-3xl font-bold mt-2">
                {item.value}
              </p>

            </div>
          );

        })}

      </div>

    </motion.div>
  );
}


export default AnalyticsOverview;