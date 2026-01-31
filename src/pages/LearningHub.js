import React, { useState, useEffect } from 'react';
import { PlayCircle, Lock, CheckCircle } from 'lucide-react';

export default function LearningHub() {
    const [lessons, setLessons] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/lessons')
            .then(res => res.json())
            .then(data => setLessons(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="container animate-fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Learning Hub 🎓</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Master financial concepts with interactive lessons and quizzes.</p>
            </header>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {lessons.length === 0 ? <p>Loading content...</p> : lessons.map((lesson) => (
                    <div key={lesson.id} className="card" style={{ display: 'flex', alignItems: 'center', transition: 'var(--transition)' }}>
                        <div style={{
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            background: lesson.unlocked ? 'rgba(0, 208, 156, 0.1)' : 'var(--color-bg)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: lesson.unlocked ? 'var(--color-primary)' : 'var(--color-text-muted)',
                            flexShrink: 0,
                            marginRight: '1.5rem'
                        }}>
                            {lesson.unlocked ? <PlayCircle size={32} /> : <Lock size={24} />}
                        </div>

                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-text-muted)', letterSpacing: '1px', marginBottom: '0.25rem' }}>
                                {lesson.category}
                            </div>
                            <h3 style={{ marginBottom: '0.25rem' }}>{lesson.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{lesson.desc}</p>
                        </div>

                        <div>
                            {lesson.unlocked ? (
                                <button className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>Start</button>
                            ) : (
                                <button className="btn btn-outline" disabled style={{ padding: '0.5rem 1.25rem', opacity: 0.5, cursor: 'not-allowed' }}>Locked</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
