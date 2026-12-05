import { useState, useEffect } from "react";
import { SYMPOSIUM_INFO } from "../constants";

const Countdown = () => {
  const [days, setDays] = useState("00");
  const [hours, setHours] = useState("00");
  const [minutes, setMinutes] = useState("00");
  const [seconds, setSeconds] = useState("00");

  useEffect(() => {
    const targetDate = new Date(SYMPOSIUM_INFO.countdownTargetISO).getTime();
    const pad = (n) => (n < 10 ? "0" : "") + n;

    const updateTimer = () => {
      const currentDate = new Date().getTime();
      const secondsLeft = Math.max(0, (targetDate - currentDate) / 1000);

      setDays(pad(parseInt(secondsLeft / 86400, 10)));
      setHours(pad(parseInt((secondsLeft % 86400) / 3600, 10)));
      setMinutes(pad(parseInt((secondsLeft % 3600) / 60, 10)));
      setSeconds(pad(parseInt(secondsLeft % 60, 10)));

      return secondsLeft === 0;
    };

    updateTimer();
    const interval = setInterval(() => {
      if (updateTimer()) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-4 w-full max-w-md sm:max-w-lg mx-auto mt-2 text-pink-200">
      <div className="flex flex-col items-center justify-center text-center px-1.5 sm:px-4 bg-transparent border-r-2 border-blue-100/80">
        <span className="text-blue-100 font-bold text-2xl sm:text-4xl lg:text-5xl leading-none tabular-nums">
          {days}
        </span>
        <p className="text-blue-200 font-bold text-xs sm:text-base lg:text-lg mt-1 mb-0 tracking-wider">DAYS</p>
      </div>
      <div className="flex flex-col items-center justify-center text-center px-1.5 sm:px-4 bg-transparent border-r-2 border-blue-100/80">
        <span className="text-blue-100 font-bold text-2xl sm:text-4xl lg:text-5xl leading-none tabular-nums">
          {hours}
        </span>
        <p className="text-blue-200 font-bold text-xs sm:text-base lg:text-lg mt-1 mb-0 tracking-wider">HRS</p>
      </div>
      <div className="flex flex-col items-center justify-center text-center px-1.5 sm:px-4 bg-transparent border-r-2 border-blue-100/80">
        <span className="text-blue-100 font-bold text-2xl sm:text-4xl lg:text-5xl leading-none tabular-nums">
          {minutes}
        </span>
        <p className="text-blue-200 font-bold text-xs sm:text-base lg:text-lg mt-1 mb-0 tracking-wider">MINS</p>
      </div>
      <div className="flex flex-col items-center justify-center text-center px-1.5 sm:px-4 bg-transparent">
        <span className="text-blue-100 font-bold text-2xl sm:text-4xl lg:text-5xl leading-none tabular-nums">
          {seconds}
        </span>
        <p className="text-blue-200 font-bold text-xs sm:text-base lg:text-lg mt-1 mb-0 tracking-wider">SECS</p>
      </div>
    </div>
  );
};

export default Countdown;
