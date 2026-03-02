import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from "recharts";

const studentMarks = [
  { id: 1, subject: "Mathematics", mark: 95 },
  { id: 2, subject: "Physics", mark: 88 },
  { id: 3, subject: "Chemistry", mark: 82 },
  { id: 4, subject: "Biology", mark: 79 },
  { id: 5, subject: "English", mark: 85 },
  { id: 6, subject: "Bengali", mark: 91 },
  { id: 7, subject: "Higher Math", mark: 98 },
  { id: 8, subject: "ICT", mark: 94 },
  { id: 9, subject: "Social Science", mark: 76 },
  { id: 10, subject: "Religion", mark: 92 },
];
const ResultChart = () => {
  return (
    <>
      <div style={{ width: "100%", height: 400 }}>
        <ResponsiveContainer>
          <BarChart
            data={studentMarks}
            margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="subject"
              angle={-45}
              textAnchor="end"
              interval={0}
            />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="mark" fill="#4F46E5" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default ResultChart;
