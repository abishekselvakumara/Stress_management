import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  const progress = JSON.parse(localStorage.getItem("progress")) || [];

  return (
    <section className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center font-[Poppins]">
      <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-3xl p-8 w-full max-w-4xl">
        <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center">Your Progress</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={progress}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#059669" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default Dashboard;
  