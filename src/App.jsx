// React aur Toastify import kar rahe hain
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

// Main App component
const App = () => {
  // State variables: gradient count, type, aur gradients list
  const [num, setNum] = useState(12);
  const [type, setType] = useState("linear");
  const [gradients, setGradients] = useState([]);

  // Random HEX color generate karne ka function
  const getHexColorCode = () => {
    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexCode = int.toString(16);
    const colorHex = hexCode.padEnd(6, "0"); // 6 digit HEX code ensure karna
    return `#${colorHex}`;
  };

  // Gradient generate karne ka function
  const generateGradient = () => {
    const colors = [];

    for (let i = 0; i < num; i++) {
      const color1 = getHexColorCode();
      const color2 = getHexColorCode();
      const degree = Math.floor(Math.random() * 360);
      const degreeString = `${degree}deg`;

      // Linear ya radial gradient banake array me push karna
      if (type === "linear") {
        colors.push({
          gradient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
          css: `background: 'linear-gradient(${degreeString}, ${color1}, ${color2})'`,
        });
      } else {
        colors.push({
          gradient: `radial-gradient(circle, ${color1}, ${color2})`,
          css: `background: 'radial-gradient(circle ${color1}, ${color2})'`,
        });
      }
    }

    setGradients(colors); // Final gradients set karna
  };

  // Gradient CSS copy karne ka function
  const onCopy = (css) => {
    navigator.clipboard.writeText(css);
    toast.success("Gradient code copied !", { position: "top-center" });
  };

  // Jab bhi num ya type change ho, naye gradients generate karo
  useEffect(() => {
    generateGradient();
  }, [num, type]);

  // UI render karna
  return (
    <div className="min-h-screen bg-white py-12">
      <div className="w-11/12 md:w-9/12 mx-auto space-y-8">
        {/* Header section with input controls */}
        <div
          className="flex flex-col md:flex-row items-center gap-4  justify-between p-6 md:p-6 rounded-xl transition-all duration-300"
          style={{
            background: getHexColorCode(), // Random background color
          }}
        >
          <h1 className="text-2xl md:3xl md:text-center sm:text-center font-bold">🎨 Gradient Generator - {type}</h1>
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Gradient count input */}
            <input
              value={num}
              className="border border-slate-300 bg-white rounded-lg w-full sm:w-[100px] p-2"
              placeholder="12"
              onChange={(e) => setNum(Number(e.target.value))}
            />
            {/* Gradient type selector */}
            <select
              value={type}
              className="border border-slate-300 bg-white rounded-lg w-full sm:w-[100px] p-2"
              onChange={(e) => setType(e.target.value)}
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>
            {/* Generate button */}
            <button
              className=" w-full sm:w-auto px-6 sm:px-16 py-2 bg-rose-500 text-white rounded font-medium hover:bg-rose-600 transition-all"
              onClick={generateGradient}
            >
              Generate
            </button>
          </div>
        </div>

        {/* Gradient cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {gradients.map((item, index) => (
            <div
              key={index}
              className="h-[180px] rounded-xl relative"
              style={{
                background: item.gradient,
              }}
            >
              {/* Copy button */}
              <button
                onClick={() => onCopy(item.css)}
                className="bg-black/50 hover:bg-black text-white rounded absolute bottom-2 right-2 sm:text-shadow-violet-200 text-[10px] py-1 px-2"
              >
                COPY
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* Toast container for notifications */}
      <ToastContainer />
    </div>
  );
};

export default App;
