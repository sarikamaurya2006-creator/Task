import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="card card-body col-lg-6 width-20rem bg-dark rounded-circle text-light text-center">
      <h1>Digital Clock</h1>
      <h2>{time}</h2>
    </div>
  );
}

export default Clock;
