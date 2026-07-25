import { motion } from "framer-motion";
import {
  Users,
  AlertTriangle,
  Wind,
  Wallet
} from "lucide-react";


function KpiCards() {

  const cards = [
    {
      title: "Population",
      value: "19.6M",
      icon: Users,
    },
    {
      title: "Active Alerts",
      value: "128",
      icon: AlertTriangle,
    },
    {
      title: "Air Quality",
      value: "63 AQI",
      icon: Wind,
    },
    {
      title: "Budget Usage",
      value: "74%",
      icon: Wallet,
    },
  ];


  return (

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

      {cards.map((card, index) => {

        const Icon = card.icon;

        return (

          <motion.div

            key={card.title}

            initial={{ opacity: 0, y: 30 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}

            whileHover={{
              scale: 1.05,
            }}

            className="bg-white rounded-xl shadow p-6"

          >

            <div className="flex justify-between items-center">

              <h3 className="text-gray-500 font-medium">
                {card.title}
              </h3>


              <Icon
                size={28}
                className="text-green-600"
              />

            </div>


            <h1 className="text-3xl font-bold mt-4 text-green-700">
              {card.value}
            </h1>


          </motion.div>

        );

      })}

    </div>

  );
}


export default KpiCards;