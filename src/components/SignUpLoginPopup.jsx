function SignUpLoginPopup() {   
    return (
        <div>
            <div>
                <h1>Want to personalize your experience? 
                    Sign up or log in to save your favorite plushies and receive exclusive offers!
                </h1>
            </div>   
            <div>
                <button className="bg-blue-700/30 hover:bg-blue-700 py-2 px-4 rounded border border-blue-700/70 hover:scale-105 transition">
                    Sign up!
                </button>
                <button className="bg-blue-700/30 hover:bg-blue-700 py-2 px-4 rounded border border-blue-700/70 hover:scale-105 transition">
                    Log in
                </button>   
            </div>
        </div>
    )
}

export default SignUpLoginPopup;