import YarnIcon from '../pictures/yarnAndHookIcon.png';
import { useState } from 'react';


function Header() {
    const [roll, setRoll] = useState(false);
    return (
        <div className="min-h-screen bg-blue-600/30 text-white">
        
                    {/* Header */}
                    <div className="flex justify-between items-center p-4">
                        <div className="flex items-center">
                            <h1 className="text-2xl font-bold hover:scale-105 transition">
                                Kikijev Svet Heklanja
                            </h1>
                            <img
                                className={`w-10 h-10 ml-2 ${roll ? 'animate-bounceOnce' : 'cursor-pointer'}`}
                                src={YarnIcon}
                                alt="yarn and hook"
                                onMouseEnter={() => !roll && setRoll(true)}
                                onAnimationEnd={() => setTimeout(() => setRoll(false), 100)}
                            />
                        </div>
        
                        <button className="bg-blue-700/30 hover:bg-blue-700 py-2 px-4 rounded border border-blue-700/70 hover:scale-105 transition">
                            Sign up!
                        </button>
            </div>
        </div>
         

    )
}

export default Header;