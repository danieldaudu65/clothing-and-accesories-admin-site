import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { logo, logo2, user } from "../assets";

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="w-full shadow-md z-50 bg-white">
            {/* Main Navbar */}
            <div className="flex items-center justify-between  pr-5  md:px-20">
                {/* Logo */}
                <span className="text-[2.5rem] text-[#D26C0D] font-extrabold font-serif">
                    <img src= {logo2} className=" w-18 lg:w-32" alt="" />
                </span>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-16">
                    <Link to="/add-product">
                        <li className="text-[20px] font-medium text-black hover:text-[#D26C0D] transition">
                            Add Product
                        </li>
                    </Link>
                    <Link to="/home">
                        <li className="text-[20px] font-medium text-black hover:text-[#D26C0D] transition">
                            All Product
                        </li>
                    </Link>
                    <Link to="/view-orders">
                        <li className="text-[20px] font-medium text-black hover:text-[#D26C0D] transition">
                            View Orders
                        </li>
                    </Link>
                </ul>

                {/* Profile */}
                <div className="hidden md:flex items-center gap-2">
                    <img src={user} alt="admin" className="w-12" />
                    <FaChevronDown className="text-xl" />
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-xl text-black"
                    onClick={() => setMenuOpen(true)}
                >
                    <FaBars />
                </button>
            </div>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="fixed top-0 right-0 w-3/4 sm:w-1/2 h-full bg-white shadow-xl flex flex-col p-6 z-50"
                    >
                        {/* Close Button */}
                        <button
                            className="self-end text-xl text-black mb-6"
                            onClick={() => setMenuOpen(false)}
                        >
                            <FaTimes />
                        </button>

                        {/* Mobile Menu Links */}
                        <ul className="flex flex-col gap-6 mt-8">
                            <Link to="/add-product" onClick={() => setMenuOpen(false)}>
                                <li className="text-[14px] font-medium text-black hover:text-[#D26C0D] transition">
                                    Add Product
                                </li>
                            </Link>
                            <Link to="/home" onClick={() => setMenuOpen(false)}>
                                <li className="text-[14px] font-medium text-black hover:text-[#D26C0D] transition">
                                    All Product
                                </li>
                            </Link>
                            <Link to="/view-orders" onClick={() => setMenuOpen(false)}>
                                <li className="text-[14px] font-medium text-black hover:text-[#D26C0D] transition">
                                    View Orders
                                </li>
                            </Link>
                        </ul>

                        {/* Profile Section */}
                        <div className="mt-auto flex items-center gap-3 border-t pt-4">
                            <img src={user} alt="admin" className="w-8" />
                            <FaChevronDown className="text-xl" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
