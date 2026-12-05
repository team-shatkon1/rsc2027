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
    <div className="flex justify-center items-center w-full lg:w-1/2 object-contain mx-auto mb-8 text-pink-200">
      <div className="text-center px-3 w-20 sm:w-24 bg-transparent border-r-2 border-blue-100">
        <span className="text-blue-100 font-bold text-3xl sm:text-5xl leading-none">
          {days}
        </span>
        <p className="text-blue-200 font-bold text-md sm:text-lg">DAYS</p>
      </div>
      <div className="text-center px-3 w-20 sm:w-24 bg-transparent border-r-2 border-blue-100">
        <span className="text-blue-100 font-bold text-3xl sm:text-5xl leading-none">
          {hours}
        </span>
        <p className="text-blue-200 font-bold text-md sm:text-lg">HRS</p>
      </div>
      <div className="text-center px-3 w-20 sm:w-24 bg-transparent border-r-2 border-blue-100">
        <span className="text-blue-100 font-bold text-3xl sm:text-5xl leading-none">
          {minutes}
        </span>
        <p className="text-blue-200 font-bold text-md sm:text-lg">MINS</p>
      </div>
      <div className="text-center px-3 w-20 sm:w-24 bg-transparent">
        <span className="text-blue-100 font-bold text-3xl sm:text-5xl leading-none">
          {seconds}
        </span>
        <p className="text-blue-200 font-bold text-md sm:text-lg">SECS</p>
      </div>
    </div>
  );
};

export default Countdown;
