import React, { useState } from 'react';
import { PieChart } from 'lucide-react';

export default function BudgetPlanner() {
    const [income, setIncome] = useState(50000);

    const needs = income * 0.5;
    const wants = income * 0.3;
    const savings = income * 0.2;

    const handleSave = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/budget', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: 1, income, needs, wants, savings })
            });
            if (res.ok) alert('Budget Plan Saved! 🎉');
        } catch (err) { alert('Failed to save budget.'); }
    };

    return (
        <div className="container animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Budget Planner 💰</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Use the 50/30/20 rule to allocate your monthly income effectively.</p>
            </header>

            <div className="grid grid-cols-2 gap-8">
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Monthly Income</h3>
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Enter your total monthly income (₹)</label>
                        <input
                            type="number"
                            value={income}
                            onChange={(e) => setIncome(Number(e.target.value))}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                fontSize: '1.5rem',
                                fontWeight: 600,
                                background: 'var(--color-bg)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-text)',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ padding: '1.5rem', background: 'rgba(56, 189, 248, 0.05)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-border)' }}>
                        <h4 style={{ marginBottom: '0.5rem', color: 'var(--color-accent)' }}>💡 What is 50/30/20?</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                            A simple rule to split your after-tax income:<br />
                            • <b>50% on Needs</b> (Rent, Groceries)<br />
                            • <b>30% on Wants</b> (Dining, Hobbies)<br />
                            • <b>20% on Savings</b> (Investments, Emergency Funds)
                        </p>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3>Allocation Breakdown</h3>

                    <AllocationItem label="Needs" percent="50%" amount={needs} color="#38bdf8" />
                    <AllocationItem label="Wants" percent="30%" amount={wants} color="#a855f7" />
                    <AllocationItem label="Savings" percent="20%" amount={savings} color="#00D09C" />

                    <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
                        <button onClick={handleSave} className="btn btn-primary" style={{ width: '100%' }}>Save Budget Plan</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AllocationItem({ label, percent, amount, color }) {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 600 }}>{label} <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>({percent})</span></span>
                <span style={{ fontWeight: 600 }}>₹{amount.toLocaleString()}</span>
            </div>
            <div style={{ height: '10px', background: 'var(--color-bg)', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{ width: percent, height: '100%', background: color, borderRadius: '5px' }}></div>
            </div>
        </div>
    );
}
