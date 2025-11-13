import React from 'react'
import { logo2 } from '../assets';
// import logo2 from './assets'
const Loader = () => {
 return (
        <div className="flex items-center justify-center w-full h-[60vh]">
            <img
                src={logo2}
                alt="Logo Loader"
                className="w-24 animate-bounce"
            />
        </div>
    );
}

export default Loader