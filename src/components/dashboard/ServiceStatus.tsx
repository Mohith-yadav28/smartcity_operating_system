import { motion } from "framer-motion";


function ServiceStatus() {

  const services = [
    {
      name: "Police Department",
      status: "Active",
      icon: "🚓",
    },
    {
      name: "Hospitals",
      status: "Available",
      icon: "🏥",
    },
    {
      name: "Fire Department",
      status: "Ready",
      icon: "🚒",
    },
    {
      name: "Electricity",
      status: "Stable",
      icon: "⚡",
    },
  ];


  return (

    <motion.div

      initial={{ opacity: 0, y: 40 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.6 }}

      className="bg-white p-6 rounded-xl shadow"

    >

      <h2 className="text-xl font-bold text-gray-700 mb-5">
        City Services Status
      </h2>


      <div className="space-y-4">

        {services.map((service, index) => (

          <motion.div

            key={index}

            initial={{ opacity: 0, x: -20 }}

            animate={{ opacity: 1, x: 0 }}

            transition={{ delay: index * 0.1 }}

            whileHover={{ scale: 1.03 }}

            className="flex items-center justify-between p-4 bg-gray-100 rounded-lg"

          >

            <div className="flex items-center gap-3">

              <span className="text-3xl">
                {service.icon}
              </span>

              <span className="font-semibold text-gray-700">
                {service.name}
              </span>

            </div>


            <span className="text-green-600 font-bold">
              {service.status}
            </span>


          </motion.div>

        ))}

      </div>


    </motion.div>

  );
}


export default ServiceStatus;