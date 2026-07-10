import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ProjectWorkloadChart({ data }: any) {
  return (
    <div className="h-80">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="projectName" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="reports" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
