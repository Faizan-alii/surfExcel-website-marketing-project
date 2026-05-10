import { useStore } from '../store/useStore';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#0056b3', '#00aaff', '#38bdf8', '#818cf8', '#002d72', '#60a5fa', '#f9423a'];

export const SmartCharts = () => {
  const { columns, analytics } = useStore();

  if (!columns.length) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {columns.map((col, index) => {
        const data = analytics[col.name]?.chartData;
        if (!data || data.length === 0) return null;

        const isPieChart = col.type === 'categorical' && data.length <= 5;

        return (
          <div key={index} className="bg-[#001738]/80 backdrop-blur-md p-8 rounded-3xl flex flex-col border border-[#0056b3]/50 shadow-xl">
            <h3 className="text-xl font-black text-white mb-2 truncate">{col.name}</h3>
            <p className="text-xs font-bold text-[#00aaff] mb-8 uppercase tracking-widest">Type: <span className="capitalize">{col.type}</span></p>
            
            <div className="h-72 w-full flex-grow">
              <ResponsiveContainer width="100%" height="100%">
                {isPieChart ? (
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="count"
                      nameKey="name"
                    >
                      {data.map((entry, i) => (
                        <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#002d72', borderColor: '#0056b3', borderRadius: '12px', color: '#fff' }}
                      itemStyle={{ color: '#00aaff', fontWeight: 'bold' }}
                    />
                  </PieChart>
                ) : (
                  <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#002d72" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#93c5fd" 
                      fontSize={12} 
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => String(value).length > 15 ? String(value).substring(0, 15) + '...' : value}
                      angle={-45}
                      textAnchor="end"
                    />
                    <YAxis stroke="#93c5fd" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{ fill: '#002d72', opacity: 0.5 }}
                      contentStyle={{ backgroundColor: '#002d72', borderColor: '#0056b3', borderRadius: '12px', color: '#fff' }}
                      itemStyle={{ color: '#00aaff', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="count" fill="#0056b3" radius={[6, 6, 0, 0]}>
                      {data.map((entry, i) => (
                        <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
        );
      })}
    </div>
  );
};
