interface TimeInterval {
  start: string;
  end: string;
}

interface Time {
  hours: number;
  minutes: number;
}

const parseTime = (timeStr: string): Time => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return { hours, minutes };
};

const formatTime = (time: Time): string => {
  const h = time.hours.toString().padStart(2, "0");
  const m = time.minutes.toString().padStart(2, "0");
  return `${h}:${m}`;
};

const calculateBedTime = (interval: TimeInterval): string => {
  let start = parseTime(interval.start);
  let end = parseTime(interval.end);

  if (start.minutes < end.minutes) {
    start.minutes += 60;
    start.hours -= 1;
  }

  const diffMinutes = start.minutes - end.minutes;
  const diffHours = (start.hours - end.hours + 24) % 24;

  return formatTime({ hours: diffHours, minutes: diffMinutes });
};

const bedTime = (...intervals: [string, string][]): string[] => {
  return intervals.map(([start, end]) => calculateBedTime({ start, end }));
};

console.log(
  bedTime(
    ["06:15", "10:00"],
    ["08:00", "10:00"],
    ["09:30", "10:00"],
    ["20:00", "10:00"],
  ),
);
