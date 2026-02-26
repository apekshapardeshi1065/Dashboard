import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, 
  ComposedChart, CartesianGrid 
} from 'recharts';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Dashboard = ({ data }) => {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50">
      
      <div className="h-80 bg-white shadow-md p-4 rounded-xl border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-4">Monthly Sales (Bar)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>


      <div className="h-80 bg-white shadow-md p-4 rounded-xl border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-4">Revenue Growth (Line)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="h-80 bg-white shadow-md p-4 rounded-xl border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-4">User Reach (Area)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="users" stroke="#f59e0b" fill="#fef3c7" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    
      <div className="h-80 bg-white shadow-md p-4 rounded-xl border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-4">Market Split (Pie)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <PieChart>
            <Pie data={data} dataKey="sales" nameKey="month" cx="50%" cy="50%" outerRadius={70} label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="h-80 bg-white shadow-md p-4 rounded-xl border border-gray-100 md:col-span-2">
        <h3 className="font-bold text-gray-700 mb-4">Overall Summary (Mixed)</h3>
        <ResponsiveContainer width="100%" height="85%">
          <ComposedChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <CartesianGrid stroke="#f5f5f5" />
            <Bar dataKey="sales" barSize={40} fill="#413ea0" />
            <Line type="monotone" dataKey="revenue" stroke="#ff7300" strokeWidth={2} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default Dashboard;