import {

  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell

} from "recharts";

import "../styles/careerchart.css";

function CareerChart({ career }) {

  // =====================================
  // DYNAMIC DATA
  // =====================================

  const data = [

    {
      name: "Cybersecurity",
      score: 95
    },

    {
      name: "Mobile",
      score: 82
    },

    {
      name: "Web",
      score: 70
    },

    {
      name: "AI",
      score: 60
    },

    {
      name: "UI/UX",
      score: 55
    }

  ];

  // =====================================
  // BAR COLORS
  // =====================================

  const colors = [

    "#00E5FF",
    "#00FF99",
    "#FFD54F",
    "#FF6BFF",
    "#FF8A65"

  ];

  return (

    <div className="chart-card">

      {/* TITLE */}

      <h2 className="chart-title">

        🟢 Career Scores

      </h2>

      {/* CHART */}

      <div className="chart-container">

        <ResponsiveContainer
          width="100%"
          height={320}
        >

          <BarChart
            data={data}
            margin={{

              top: 20,
              right: 20,
              left: 0,
              bottom: 5

            }}
          >

            {/* GRID */}

            <CartesianGrid

              stroke="#1e293b"

              strokeDasharray="3 3"

            />

            {/* X AXIS */}

            <XAxis

              dataKey="name"

              stroke="#ffffff"

              tick={{

                fill: "#ffffff",

                fontSize: 14

              }}

            />

            {/* Y AXIS */}

            <YAxis

              stroke="#ffffff"

              tick={{

                fill: "#ffffff"

              }}

            />

            {/* TOOLTIP */}

            <Tooltip

              contentStyle={{

                backgroundColor: "#0f172a",

                border:
                  "1px solid #00E5FF",

                borderRadius: "12px",

                color: "#ffffff"

              }}

            />

            {/* BARS */}

            <Bar

              dataKey="score"

              radius={[12, 12, 0, 0]}

            >

              {

                data.map((entry, index) => (

                  <Cell

                    key={`cell-${index}`}

                    fill={
                      colors[index % colors.length]
                    }

                  />

                ))

              }

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default CareerChart;