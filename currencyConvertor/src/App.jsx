import React, { useState } from "react";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import InputBox from "./components/InputBox";
import { HiArrowsRightLeft, HiCurrencyDollar } from "react-icons/hi2";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [convertedAmount, setconvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = [from, ...Object.keys(currencyInfo).filter((c) => c !== from)];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setconvertedAmount(amount);
  };

  const convert = () => {
    setconvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
      className="w-full min-h-screen flex flex-col justify-center items-center bg-cover bg-no-repeat relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1500&q=80')",
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-blue-700/40 to-purple-700/60 z-0"></div>

      <div className="w-full max-w-md mx-auto mt-10 mb-10 relative z-10">
        <h1 className="flex items-center justify-center gap-2 text-4xl font-extrabold text-center mb-8 text-white drop-shadow-lg tracking-wide">
          <HiCurrencyDollar className="text-yellow-300 animate-bounce" size={40} />
          Currency Converter
        </h1>
        <div className="border border-white/30 rounded-2xl p-8 backdrop-blur-2xl bg-white/20 shadow-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-6">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={setFrom}
                selectCurrency={from}
                onAmountChange={setAmount}
              />
            </div>

            <div className="relative w-full h-16 mb-6 flex items-center justify-center">
              <button
                type="button"
                onClick={swap}
                className="border-2 border-white rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 shadow-xl flex items-center gap-3 hover:scale-105 hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                title="Swap currencies"
              >
                <HiArrowsRightLeft size={28} className="animate-spin-slow" />
                Swap
              </button>
            </div>

            <div className="w-full mt-6 mb-8">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={setTo}
                selectCurrency={to}
                amountDisabled
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-yellow-500 hover:to-pink-600 transition-colors text-white px-4 py-4 rounded-xl font-bold shadow-lg text-lg tracking-wide"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
        <div className="text-center mt-8 text-white font-bold text-2xl drop-shadow animate-fade-in">
          {amount > 0 && (
            <span>
              {amount} {from} ={" "}
              <span className="font-extrabold text-yellow-300">{convertedAmount} {to}</span>
            </span>
          )}
        </div>
      </div>
      <footer className="mt-auto mb-4 text-white/70 text-xs text-center relative z-10">
        Powered by Frankfurter API &mdash; Made with React & Tailwind CSS
      </footer>
    </div>
  );
}

export default App;