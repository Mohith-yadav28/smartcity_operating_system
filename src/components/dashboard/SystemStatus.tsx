import { CheckCircle, Wifi } from "lucide-react";


function SystemStatus() {

  return (
    <div className="bg-green-900 text-white rounded-xl p-4 mt-8 flex justify-between items-center">

      <div className="flex items-center gap-3">
        <CheckCircle size={25} />

        <div>
          <h3 className="font-bold">
            All Systems Operational
          </h3>

          <p className="text-sm text-green-200">
            Smart City network running smoothly
          </p>
        </div>
      </div>


      <div className="flex items-center gap-2">
        <Wifi size={22} />

        <span>
          Online
        </span>
      </div>

    </div>
  );
}


export default SystemStatus;