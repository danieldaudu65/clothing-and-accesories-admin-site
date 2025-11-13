import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import Pending from "../components/Pending";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// import Navbar from "../../Components/Navbar/Navbar";
// import Pending from "../../Components/pending/Pending";

const ViewOrders: React.FC = () => {
  const [activeTab, setActiveTab] = useState("Pending Orders");

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen p-6">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center text-gray-600 mb-6 text-sm md:text-base">
            <span>Home</span>
            <FaChevronRight className="mx-2 text-gray-400" />
            <span className="font-semibold">{activeTab}</span>
          </div>

          {/* Tabs */}
          <ul className="flex space-x-4 border-b mb-6">
            <li
              className={`cursor-pointer pb-2 font-medium ${activeTab === "Pending Orders"
                  ? "border-b-2 border-black text-black"
                  : "text-gray-500"
                }`}
              onClick={() => setActiveTab("Pending Orders")}
            >
              <Link to="/order">Pending Orders</Link>
            </li>
          </ul>

          {/* Active Component */}
          {activeTab === "Pending Orders" && <Pending />}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ViewOrders;

