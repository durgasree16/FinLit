import React, { useState } from 'react';
import { LineChart } from 'lucide-react';

export default function SipSimulator() {
    const [amount, setAmount] = useState(5000);
    const [rate, setRate] = useState(12);
    const [years, setYears] = useState(10);

    const calculateSIP = () => {
        const i = rate / 12 / 100;
        const n = years * 12;
        const futureValue = amount * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
        const totalInvested = amount * n;
        return {
            invested: Math.round(totalInvested),
            estimated: Math.round(futureValue - totalInvested),
            total: Math.round(futureValue)
        };
    };

    const results = calculateSIP();

    return (
        <div className="container animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>SIP Simulator 📈</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Visualize the power of compounding with Systematic Investment Plans.</p>
            </header>

            <div className="grid grid-cols-2 gap-8">
                <div className="card">
                    <InputSlider label="Monthly Investment (₹)" value={amount} min={500} max={100000} step={500} onChange={setAmount} />
                    <InputSlider label="Expected Return Rate (% p.a)" value={rate} min={1} max={30} step={0.5} onChange={setRate} />
                    <InputSlider label="Time Period (Years)" value={years} min={1} max={50} step={1} onChange={setYears} />
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <div style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Total Value after {years} Years</div>
                        <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--color-primary)' }}>₹{results.total.toLocaleString()}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Invested Amount</div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>₹{results.invested.toLocaleString()}</div>
                        </div>
                        <div style={{ padding: '1rem', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Est. Returns</div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#10B981' }}>₹{results.estimated.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InputSlider({ label, value, min, max, step, onChange }) {
    return (
        <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <label style={{ fontWeight: 500 }}>{label}</label>
                <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                    {value}
                </span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                style={{
                    width: '100%',
                    accentColor: 'var(--color-primary)',
                    cursor: 'pointer'
                }}
            />
        </div>
    );
}
