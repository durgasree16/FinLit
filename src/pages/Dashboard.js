import React, { useState, useEffect } from 'react';
import { TrendingUp, Wallet, Award, ArrowUpRight } from 'lucide-react';

export default function Dashboard() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Fetch from our local backend
        fetch('http://localhost:5000/api/user')
            .then(res => res.json())
            .then(data => setUser(data))
            .catch(err => console.error(err));
    }, []);

    if (!user) return <div className="container animate-fade-in">Loading...</div>;

    return (
        <div className="container animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Welcome back, {user.name}! 👋</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Here's your financial overview for today.</p>
            </header>

            <div className="grid grid-cols-3 gap-8" style={{ marginBottom: '2rem' }}>
                <StatCard icon={Wallet} label="Total Savings" value={`₹${user.Budget?.savings.toLocaleString()}`} change="+12%" />
                <StatCard icon={TrendingUp} label="Net Worth" value="₹1.2L" change="+5.4%" />
                <StatCard icon={Award} label="XP Points" value={user.xp} change="+250 this week" />
            </div>

            <div className="grid grid-cols-2 gap-8">
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Active Goals</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {user.Goals?.map(goal => (
                            <GoalItem key={goal.id} title={goal.title} current={goal.currentAmount} target={goal.targetAmount} />
                        ))}
                    </div>
                </div>

                <div className="card" style={{ background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Quick Add Goal</h3>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const title = e.target.title.value;
                        const target = e.target.target.value;
                        if (!title || !target) return;
                        fetch('http://localhost:5000/api/goals', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ userId: 1, title, targetAmount: target, currentAmount: 0 })
                        }).then(() => window.location.reload());
                    }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input name="title" placeholder="Goal Name" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', color: 'white' }} />
                        <input name="target" type="number" placeholder="Target Amount (₹)" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', color: 'white' }} />
                        <button className="btn btn-primary" style={{ width: '100%' }}>Create Goal</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, change }) {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '0.5rem', color: 'var(--color-accent)' }}>
                    <Icon size={24} />
                </div>
                <span style={{ fontSize: '0.875rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <ArrowUpRight size={14} /> {change}
                </span>
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>{value}</div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{label}</div>
        </div>
    );
}

function GoalItem({ title, current, target }) {
    const percent = Math.min(100, Math.round((current / target) * 100));
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <span>{title}</span>
                <span>{percent}%</span>
            </div>
            <div style={{ height: '8px', background: 'var(--color-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${percent}%`, height: '100%', background: 'var(--color-primary)', borderRadius: '4px', transition: 'width 1s ease' }}></div>
            </div>
        </div>
    );
}
