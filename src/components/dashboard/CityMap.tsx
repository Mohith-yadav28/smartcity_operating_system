import { motion } from "framer-motion";


function CityMap() {

  return (

    <motion.div

      initial={{ opacity: 0, y: 40 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.6 }}

      className="bg-white p-6 rounded-xl shadow"

    >

      <h2 className="text-xl font-bold text-gray-700 mb-5">
        Live City Map
      </h2>


      <div className="h-72 bg-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">


        {/* Map Grid */}

        <div className="absolute inset-0">

          <div className="grid grid-cols-4 grid-rows-4 h-full">

            {Array.from({ length: 16 }).map((_, index) => (

              <div
                key={index}
                className="border border-green-200"
              />

            ))}

          </div>

        </div>



        {/* Locations */}

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2
          }}
          className="absolute top-12 left-20 text-3xl"
        >
          🚦
        </motion.div>


        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2.5
          }}
          className="absolute top-28 right-24 text-3xl"
        >
          🏥
        </motion.div>


        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 3
          }}
          className="absolute bottom-10 left-36 text-3xl"
        >
          🚓
        </motion.div>


        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2.2
          }}
          className="absolute bottom-16 right-16 text-3xl"
        >
          ⚡
        </motion.div>



        <div className="z-10 bg-white px-4 py-2 rounded-lg shadow font-semibold">
          Smart City Live Monitoring Map
        </div>


      </div>


    </motion.div>

  );
}


export default CityMap;