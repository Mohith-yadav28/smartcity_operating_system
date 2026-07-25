import { motion } from "framer-motion";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


function TrafficChart() {

  const data = [
    { time: "6 AM", traffic: 40 },
    { time: "9 AM", traffic: 85 },
    { time: "12 PM", traffic: 60 },
    { time: "3 PM", traffic: 75 },
    { time: "6 PM", traffic: 95 },
    { time: "9 PM", traffic: 50 },
  ];


  return (

    <motion.div

      initial={{ opacity: 0, x: -50 }}

      animate={{ opacity: 1, x: 0 }}

      transition={{ duration: 0.6 }}

      className="bg-white p-6 rounded-xl shadow"

    >

      <h2 className="text-xl font-bold text-gray-700 mb-4">
        Traffic Flow Monitoring
      </h2>


      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="time" />

          <YAxis />

          <Tooltip />


          <Line
            type="monotone"
            dataKey="traffic"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>


    </motion.div>

  );
}


export default TrafficChart;