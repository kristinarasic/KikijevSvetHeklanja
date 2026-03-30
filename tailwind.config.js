/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        
          bounce: {
            "0%": { transform: "translateY(0)" },      
            "14%": { transform: "translateY(-25%)" },  
            "28%": { transform: "translateY(0)" },     
            "42%": { transform: "translateY(-15%)" },  
            "57%": { transform: "translateY(0)" },     
            "71%": { transform: "translateY(-8%)" },   
            "85%": { transform: "translateY(0)" },      
            "100%": { transform: "translateY(5%)" },   
          },
        
        },
      },
      animation: {
        bounceOnce: "bounce 2s", 
      },
    },

};