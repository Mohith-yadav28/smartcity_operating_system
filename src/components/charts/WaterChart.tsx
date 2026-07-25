import { motion } from "framer-motion";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


function WaterChart() {

  const data = [
    { day: "Mon", usage: 400 },
    { day: "Tue", usage: 550 },
    { day: "Wed", usage: 300 },
    { day: "Thu", usage: 700 },
    { day: "Fri", usage: 500 },
    { day: "Sat", usage: 650 },
  ];


  return (
    <motion.div

      initial={{ opacity: 0, x: 50 }}

      animate={{ opacity: 1, x: 0 }}

      transition={{ duration: 0.6 }}

      className="bg-white p-6 rounded-xl shadow"

    >

      <h2 className="text-xl font-bold text-gray-700 mb-4">
        Water Consumption Monitoring
      </h2>


      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Bar 
            dataKey="usage"
          />

        </BarChart>

      </ResponsiveContainer>


    </motion.div>
  );
}


export default WaterChart;