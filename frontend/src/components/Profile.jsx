import React, { useContext, useEffect, useState } from "react";
import { cal_context } from "../contexts/cal_expense";
import { FaUserCircle } from "react-icons/fa";

const Profile = () => {
  const data = useContext(cal_context);
  const token = JSON.parse(localStorage.getItem("token"));

  const [profile_data, setprofile_data] = useState({});
  const [change_profile_details, setchange_profile_details] = useState(false);

 
  const getProfile = async () => {
    const res1 = await fetch("http://localhost:4003/user/get_user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const res2 = await res1.json();
    console.log(res2)
    setprofile_data(res2.data);
  };

  useEffect(() => {
    getProfile();
  }, []);

  const handle_input = (e) => {
    if (change_profile_details) {
      setprofile_data((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    }
  };


  const update_profile_details = async () => {
    try {
      const res1 = await fetch("http://localhost:4003/user/update_user", {
        method: "PATCH", 
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile_data),
      });
      const res2 = await res1.json();
      if (res2.result=='success') {
        alert("Profile updated successfully!");
        setchange_profile_details(false);
      } else {
        alert("Failed to update profile.");
      }
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center">
      <div className="profile_main border-2 border-gray-500 h-[500px] w-[90%] rounded-lg flex flex-col items-center gap-6">
        <div className="profile_icon mt-5">
          <FaUserCircle className="text-[60px] text-purple-500" />
        
        </div>
          <h2 className="text-xl">Profile Details</h2>
        <div className="profile_name w-[90%]">
          <span>Name : </span>
          <input
            type="text"
            name="u_name"
            value={profile_data.u_name || ""}
            className="w-[100%] h-[40px] border-2 border-gray-500 rounded-md ps-3"
            onChange={handle_input}
            disabled={!change_profile_details}
          />
        </div>

        <div className="profile_email w-[90%]">
          <span>Email : </span>
          <input
            type="email"
            name="u_email"
            value={profile_data.u_email || ""}
            className="w-[100%] h-[40px] border-2 border-gray-500 rounded-md ps-3"
            onChange={handle_input}
            disabled={!change_profile_details}
          />
        </div>

        <div className="profile_phone w-[90%]">
          <span>Mobile : </span>
          <input
            type="tel"
            name="u_phone"
            value={profile_data.u_phone || ""}
            className="w-[100%] h-[40px] border-2 border-gray-500 rounded-md ps-3"
            onChange={handle_input}
            disabled={!change_profile_details}
          />
        </div>

        <div className="change_profile flex gap-3">
          {!change_profile_details ? (
            <button
              className="p-2 text-gray-500 border-2 border-gray-500 rounded-lg"
              onClick={() => setchange_profile_details(true)}
            >
              Change Details
            </button>
          ) : (
            <>
              <button
                className="p-2 text-green-500 border-2 border-green-500 rounded-lg"
                onClick={update_profile_details}
              >
                Save
              </button>
              <button
                className="p-2 text-red-500 border-2 border-red-500 rounded-lg"
                onClick={() => {
                  setchange_profile_details(false);
                  getProfile(); 
                }}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
