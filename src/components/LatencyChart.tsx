import { AreaChart } from "@/components/ui/AreaChart";
import { useId } from "react";

interface Data {
  data: {
    time: string;
    latency: number;
  }[];
}

export default function LatencyChart({ data }: Data) {
  const chartId = useId();
  const dataFormatter = (number: number) => {
    return `${number}ms`;
  };
  return (
    <div className="relative mt-4 h-40 min-h-40 w-full" id={chartId}>
      <AreaChart
        className="h-full w-full"
        data={data}
        index="time"
        categories={["latency"]}
        valueFormatter={dataFormatter}
        colors={["emerald"]}
        showXAxis={false}
        showYAxis={false}
        showGridLines={false}
        showLegend={false}
      />
    </div>
  );
}
