import { useState, useEffect } from "react";

function LiveDateTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  const hours24 = time.getHours();
  const hours12 = hours24 % 12 || 12;   // 🔥 12-hour logic
  const ampm = hours24 >= 12 ? "PM" : "AM";

  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");

  return (
    <div className="date">
      <p>
        {days[time.getDay()]}, {time.getDate()}{" "}
        {months[time.getMonth()]} {time.getFullYear()}
      </p>
      <p>
        {hours12}:{minutes}:{seconds} {ampm}
      </p>
    </div>
  );
}

export default LiveDateTime;
