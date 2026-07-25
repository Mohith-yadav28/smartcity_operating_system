import { Bell, Search, User } from "lucide-react";


function Navbar() {

  return (

    <nav className="bg-white rounded-xl shadow p-4 flex items-center justify-between">


      {/* Title */}

      <div>

        <h2 className="text-xl font-bold text-green-700">
          Smart City Control Center
        </h2>

        <p className="text-sm text-gray-500">
          Real-time city monitoring system
        </p>

      </div>



      {/* Right Side */}

      <div className="flex items-center gap-5">


        {/* Search */}

        <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">

          <Search
            size={20}
            className="text-gray-500"
          />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-2 w-32"
          />

        </div>



        {/* Notification */}

        <div className="relative cursor-pointer">

          <Bell
            size={25}
            className="text-gray-600"
          />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
            3
          </span>

        </div>



        {/* Profile */}

        <div className="flex items-center gap-2">

          <User
            size={25}
            className="text-green-700"
          />

          <span className="font-semibold text-gray-700">
            Admin
          </span>

        </div>


      </div>


    </nav>

  );
}


export default Navbar;