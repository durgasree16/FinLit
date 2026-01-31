const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Setup (SQLite)
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, 'finlit.sqlite'),
    logging: false,
});

// Models
const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true },
    streak: { type: DataTypes.INTEGER, defaultValue: 0 },
    xp: { type: DataTypes.INTEGER, defaultValue: 0 },
});

const Goal = sequelize.define('Goal', {
    title: { type: DataTypes.STRING, allowNull: false },
    targetAmount: { type: DataTypes.FLOAT, allowNull: false },
    currentAmount: { type: DataTypes.FLOAT, defaultValue: 0 },
});

const Budget = sequelize.define('Budget', {
    income: { type: DataTypes.FLOAT, allowNull: false },
    needs: { type: DataTypes.FLOAT, defaultValue: 0 },
    wants: { type: DataTypes.FLOAT, defaultValue: 0 },
    savings: { type: DataTypes.FLOAT, defaultValue: 0 },
});

// Relationships
User.hasMany(Goal);
Goal.belongsTo(User);
User.hasOne(Budget);
Budget.belongsTo(User);

// Routes

// 1. Get User Data (Mock auth for now, getting user ID 1)
app.get('/api/user', async (req, res) => {
    try {
        let user = await User.findByPk(1, { include: [Goal, Budget] });
        if (!user) {
            // Create seed user if not exists
            user = await User.create({ name: 'Alex', email: 'alex@finlit.com', streak: 45, xp: 1250 });
            await Budget.create({ income: 50000, needs: 20000, wants: 10000, savings: 20000, UserId: user.id });
            await Goal.create({ title: 'New Laptop', targetAmount: 80000, currentAmount: 45000, UserId: user.id });
            await Goal.create({ title: 'Emergency Fund', targetAmount: 100000, currentAmount: 20000, UserId: user.id });
            // Refetch to include associations
            user = await User.findByPk(1, { include: [Goal, Budget] });
        }
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

// 2. Learning Content (Mock Data)
app.get('/api/lessons', (req, res) => {
    const lessons = [
        { id: 1, category: 'Budgeting', title: 'The 50/30/20 Rule', desc: 'Master efficient budgeting.', unlocked: true },
        { id: 2, category: 'Savings', title: 'Emergency Funds', desc: 'Why you need a safety net.', unlocked: true },
        { id: 3, category: 'Investments', title: 'Power of Compounding', desc: 'Make your money work for you.', unlocked: false },
    ];
    res.json(lessons);
});

// 3. Update Budget
app.post('/api/budget', async (req, res) => {
    try {
        const { income, needs, wants, savings, userId } = req.body;
        let budget = await Budget.findOne({ where: { UserId: userId } });
        if (budget) {
            budget = await budget.update({ income, needs, wants, savings });
        } else {
            budget = await Budget.create({ income, needs, wants, savings, UserId: userId });
        }
        res.json(budget);
    } catch (error) {
        res.status(500).json({ error: 'Failed to save budget' });
    }
});

// 4. Create/Update Goal
app.post('/api/goals', async (req, res) => {
    try {
        const { title, targetAmount, currentAmount, userId } = req.body;
        const goal = await Goal.create({ title, targetAmount, currentAmount, UserId: userId });
        res.json(goal);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create goal' });
    }
});

app.put('/api/goals/:id', async (req, res) => {
    try {
        const { currentAmount } = req.body;
        const goal = await Goal.findByPk(req.params.id);
        if (!goal) return res.status(404).json({ error: 'Goal not found' });

        await goal.update({ currentAmount });
        res.json(goal);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update goal' });
    }
});

// Sync DB and Start Server
sequelize.sync().then(() => {
    console.log('Database connected and synced');
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});
