import { useEffect, useState } from "react";

const LiveDate = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const intervel = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(intervel);
  }, []);

  const usDateFormate = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  // const bdDateFormate = {
  //   weekday: "long",
  //   year: "numeric",
  //   month: "long",
  //   day: "numeric",
  //   hour: "2-digit",
  //   minute: "2-digit",
  //   second: "2-digit",
  //   hour12: true, // 👉 AM/PM
  // };

  const usFormatted = date.toLocaleDateString("en-US", usDateFormate);
  // const bdFormatted = date.toLocaleDateString("bn-BD", bdDateFormate);

  return (
    <div>
      <p>{usFormatted}</p>
      {/* <p>{bdFormatted}</p> */}
    </div>
  );
};

export default LiveDate;
