import LineChart from "./LineChart";
function LineAnalatics() {
  const x = [
    { time: "Feb", visits: 204570 },
    { time: "Jan", visits: 100 },
    { time: "Feb", visits: 20880 },
    { time: "Feb", visits: 20470 },
    { time: "Jan", visits: 10100 },
    { time: "Feb", visits: 204750 },
    { time: "Jan", visits: 100 },
    { time: "Feb", visits: 200 }
  ];

  return (
    <div className="w-full h-full">
      <LineChart dataKey={"visits"} data={x} xAxisKey={"time"} />
    </div>
  );
}

export default LineAnalatics;
