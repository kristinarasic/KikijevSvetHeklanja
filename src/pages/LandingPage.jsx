import { useState } from 'react';
import YarnIcon from '../pictures/yarnAndHookIcon.png';
import backgroundImagePlaceholder from '../pictures/mockBackgroundForNow.avif';

function LandingPage() {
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
                        onAnimationEnd={() => setTimeout(() => setRoll(false), 1500)}
                    />
                </div>

                <button className="bg-blue-700/30 hover:bg-blue-700 py-2 px-4 rounded border border-blue-700/70 hover:scale-105 transition">
                    Sign up!
                </button>
            </div>

            {/* HERO */}
            <div
                className="w-full h-[60vh] bg-cover bg-center relative"
                style={{ backgroundImage: `url(${backgroundImagePlaceholder})` }}
            >
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-6">

                    <h2 className="text-3xl md:text-5xl font-bold">
                        From Yarn to Love: Custom Crochet Just for You
                    </h2>

                    <p className="mt-4 max-w-xl text-lg">
                        Explore unique, handcrafted plushies designed to bring warmth and joy.
                    </p>

                    {/* CTA button INSIDE hero */}
                    <button className="mt-8 bg-white text-blue-700 font-bold py-3 px-8 rounded-lg hover:scale-105 transition" onClick={() => window.location.href = '/discover'}>
                        Explore Our Plushies
                    </button>

                </div>
            </div>

            {/* SIMPLE SECTION BELOW */}
            <div className="py-12 text-center px-6">
                <h3 className="text-2xl font-bold mb-4">
                    Handmade with care 🧶
                </h3>
                <p className="max-w-xl mx-auto text-gray-200">
                    Every plushie is crafted with love, attention to detail, and a passion for crochet.
                </p>
            </div>

            {/* FOOTER */}
            <div className="py-6 bg-black/30 text-center">
                <p>© Kikijev Svet Heklanja</p>
            </div>

        </div>
    );
}

export default LandingPage;