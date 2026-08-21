"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const RANGES = ["1D", "1W", "1M", "1Y"] as const;
type Range = (typeof RANGES)[number];

interface PricePoint {
    date: string;
    price: number;
}

export default function PriceChart({ symbol }: { symbol: string }) {
    const [range, setRange] = useState<Range>("1M");
    const [data, setData] = useState<PricePoint[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`/api/stocks/${symbol}/history?range=${range}`)
            .then((res) => res.json())
            .then((points) => setData(points))
            .finally(() => setLoading(false));
    }, [symbol, range]);

    return (
        <div className="mt-8">
            <div className="flex gap-2">
                {RANGES.map((r) => (
                    <button
                        key={r}
                        onClick={() => setRange(r)}
                        className={`rounded px-3 py-1 text-sm ${r === range ? "bg-white text-black" : "bg-gray-800 text-gray-300"
                            }`}
                    >
                        {r}
                    </button>
                ))}
            </div>

            <div className="mt-4 h-64">
                {loading ? (
                    <p className="text-gray-500">Loading chart...</p>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <XAxis dataKey="date" hide />
                            <YAxis domain={["auto", "auto"]} hide />
                            <Tooltip />
                            <Line type="monotone" dataKey="price" stroke="#4ade80" dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
}