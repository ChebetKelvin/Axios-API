import React, { useEffect, useState } from "react";
import axios from "axios";
import { Mail, MapPin, User } from "lucide-react"; // Lucide icons (optional)

const UserList = () => {
  const [listOfUsers, setListOfUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setListOfUsers(response.data))
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-10 px-4 font-sans">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        User List
      </h1>

      <ul className="max-w-3xl mx-auto space-y-6">
        {listOfUsers.map((user) => (
          <li
            key={user.id}
            className="bg-white shadow-lg rounded-xl p-6 flex flex-col gap-2 hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <User className="w-5 h-5 text-blue-500" />
              {user.name}
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="w-5 h-5 text-pink-500" />
              {user.email}
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5 text-green-500" />
              {user.address.city}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
