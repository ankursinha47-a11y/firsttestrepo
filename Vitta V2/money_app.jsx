import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Bell, Settings, PieChart, Target, Shield, Zap, Calendar, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function RocketMoneyClone() {
  const [view, setView] = useState('overview');
  const [subscriptions, setSubscriptions] = useState([
    { id: 1, name: 'Netflix', amount: 15.99, nextBill: '2024-12-01', status: 'active', category: 'Entertainment', logo: '📺' },
    { id: 2, name: 'Spotify', amount: 10.99, nextBill: '2024-11-28', status: 'active', category: 'Music', logo: '🎵' },
    { id: 3, name: 'Amazon Prime', amount: 14.99, nextBill: '2024-12-05', status: 'active', category: 'Shopping', logo: '📦' },
    { id: 4, name: 'Gym Membership', amount: 49.99, nextBill: '2024-12-01', status: 'cancelled', category: 'Health', logo: '💪' },
    { id: 5, name: 'Adobe Creative', amount: 54.99, nextBill: '2024-11-30', status: 'active', category: 'Software', logo: '🎨' }
  ]);

  const [bills, setBills] = useState([
    { id: 1, name: 'Electric Bill', amount: 120.45, dueDate: '2024-11-28', status: 'upcoming', category: 'Utilities' },
    { id: 2, name: 'Internet', amount: 79.99, dueDate: '2024-11-25', status: 'paid', category: 'Utilities' },
    { id: 3, name: 'Phone Bill', amount: 85.00, dueDate: '2024-12-02', status: 'upcoming', category: 'Utilities' },
    { id: 4, name: 'Car Insurance', amount: 145.00, dueDate: '2024-12-15', status: 'upcoming', category: 'Insurance' }
  ]);

  const [savingsGoals, setSavingsGoals] = useState([
    { id: 1, name: 'Emergency Fund', target: 10000, current: 6500, icon: '🛡️' },
    { id: 2, name: 'Vacation', target: 5000, current: 2300, icon: '✈️' },
    { id: 3, name: 'New Car', target: 15000, current: 8900, icon: '🚗' }
  ]);

  const [spending, setSpending] = useState({
    categories: [
      { name: 'Food & Dining', amount: 452.30, budget: 600, color: '#ef4444' },
      { name: 'Shopping', amount: 328.75, budget: 400, color: '#f59e0b' },
      { name: 'Transportation', amount: 189.20, budget: 300, color: '#10b981' },
      { name: 'Entertainment', amount: 156.99, budget: 200, color: '#3b82f6' },
      { name: 'Bills & Utilities', amount: 385.44, budget: 500, color: '#8b5cf6' }
    ]
  });

  const totalSubscriptions = subscriptions
    .filter(s => s.status === 'active')
    .reduce((sum, s) => sum + s.amount, 0);

  const upcomingBills = bills.filter(b => b.status === 'upcoming');
  const totalUpcomingBills = upcomingBills.reduce((sum, b) => sum + b.amount, 0);

  const cancelSubscription = (id) => {
    if (confirm('Are you sure you want to cancel this subscription?')) {
      setSubscriptions(subscriptions.map(s => 
        s.id === id ? { ...s, status: 'cancelled' } : s
      ));
      alert('Subscription cancelled successfully!');
    }
  };

  const negotiateBill = (billName) => {
    alert(`We're contacting ${billName} to negotiate a better rate. We'll notify you once we have an update!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Zap className="w-10 h-10 mr-3" />
              <h1 className="text-3xl font-bold">MoneyRocket</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-white/20 rounded-lg transition">
                <Bell className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-white/20 rounded-lg transition">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setView('overview')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                view === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setView('subscriptions')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                view === 'subscriptions'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Subscriptions
            </button>
            <button
              onClick={() => setView('bills')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                view === 'bills'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Bills
            </button>
            <button
              onClick={() => setView('spending')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                view === 'spending'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Spending
            </button>
            <button
              onClick={() => setView('savings')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                view === 'savings'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Savings
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {view === 'overview' && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 font-medium">Monthly Subscriptions</span>
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">${totalSubscriptions.toFixed(2)}</p>
                <p className="text-sm text-gray-500 mt-1">{subscriptions.filter(s => s.status === 'active').length} active subscriptions</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-600">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 font-medium">Upcoming Bills</span>
                  <Calendar className="w-6 h-6 text-red-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">${totalUpcomingBills.toFixed(2)}</p>
                <p className="text-sm text-gray-500 mt-1">{upcomingBills.length} bills due soon</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600 font-medium">Potential Savings</span>
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">$287.50</p>
                <p className="text-sm text-gray-500 mt-1">per month</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">Smart Recommendations</h2>
              <div className="space-y-4">
                <div className="flex items-start p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <AlertCircle className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Unused Gym Membership</h3>
                    <p className="text-sm text-gray-600 mt-1">You haven't used your gym membership in 3 months. Cancel it and save $49.99/month.</p>
                    <button className="mt-2 text-sm text-blue-600 font-semibold hover:text-blue-700">
                      Cancel Now →
                    </button>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-green-50 rounded-lg border border-green-200">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Better Internet Rate Available</h3>
                    <p className="text-sm text-gray-600 mt-1">We found a better rate for your internet. Save $15/month by switching.</p>
                    <button className="mt-2 text-sm text-green-600 font-semibold hover:text-green-700">
                      Learn More →
                    </button>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <Target className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">You're on Track!</h3>
                    <p className="text-sm text-gray-600 mt-1">Your spending is 15% below budget this month. Keep up the great work!</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
              <div className="space-y-3">
                {[
                  { name: 'Grocery Store', amount: -85.32, date: '2024-11-20', category: 'Food' },
                  { name: 'Salary Deposit', amount: 3000.00, date: '2024-11-19', category: 'Income' },
                  { name: 'Gas Station', amount: -52.00, date: '2024-11-18', category: 'Transportation' },
                  { name: 'Netflix', amount: -15.99, date: '2024-11-17', category: 'Entertainment' }
                ].map((t, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition">
                    <div className="flex items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                        t.amount >= 0 ? 'bg-green-100' : 'bg-red-100'
                      }`}>
                        {t.amount >= 0 ? <TrendingUp className="w-6 h-6 text-green-600" /> : <TrendingDown className="w-6 h-6 text-red-600" />}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{t.name}</p>
                        <p className="text-sm text-gray-500">{t.date} • {t.category}</p>
                      </div>
                    </div>
                    <p className={`text-lg font-bold ${t.amount >= 0 ? 'text-green-600' : 'text-gray-900'}`}>
                      {t.amount >= 0 ? '+' : ''}{t.amount.toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'subscriptions' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Your Subscriptions</h2>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total Monthly Cost</p>
                  <p className="text-3xl font-bold text-blue-600">${totalSubscriptions.toFixed(2)}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subscriptions.map(sub => (
                  <div key={sub.id} className={`p-5 rounded-lg border-2 transition ${
                    sub.status === 'active' ? 'border-gray-200 hover:border-blue-300' : 'border-gray-100 bg-gray-50 opacity-60'
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center">
                        <span className="text-4xl mr-3">{sub.logo}</span>
                        <div>
                          <h3 className="font-bold text-lg">{sub.name}</h3>
                          <p className="text-sm text-gray-500">{sub.category}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        sub.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {sub.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">${sub.amount}</p>
                        <p className="text-xs text-gray-500">Next bill: {sub.nextBill}</p>
                      </div>
                      {sub.status === 'active' && (
                        <button
                          onClick={() => cancelSubscription(sub.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-semibold"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Save Money Automatically</h3>
                  <p className="text-blue-100 mb-4">We'll negotiate better rates and cancel unused subscriptions for you.</p>
                  <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                    Start Saving
                  </button>
                </div>
                <Shield className="w-32 h-32 opacity-20" />
              </div>
            </div>
          </div>
        )}

        {view === 'bills' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Upcoming Bills</h2>
              
              <div className="space-y-4">
                {bills.map(bill => (
                  <div key={bill.id} className={`p-5 rounded-lg border-2 transition ${
                    bill.status === 'paid' ? 'border-green-200 bg-green-50' : 'border-orange-200 bg-orange-50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="font-bold text-lg mr-3">{bill.name}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            bill.status === 'paid' 
                              ? 'bg-green-200 text-green-800' 
                              : 'bg-orange-200 text-orange-800'
                          }`}>
                            {bill.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{bill.category} • Due {bill.dueDate}</p>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">${bill.amount}</p>
                        {bill.status === 'upcoming' && (
                          <button
                            onClick={() => negotiateBill(bill.name)}
                            className="mt-2 text-sm text-blue-600 font-semibold hover:text-blue-700"
                          >
                            Negotiate Rate
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Bill Calendar</h3>
                <div className="space-y-3">
                  {bills.filter(b => b.status === 'upcoming').map(bill => (
                    <div key={bill.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Calendar className="w-5 h-5 text-blue-600 mr-3" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{bill.name}</p>
                        <p className="text-xs text-gray-500">{bill.dueDate}</p>
                      </div>
                      <p className="font-bold">${bill.amount}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Payment History</h3>
                <div className="space-y-3">
                  {bills.filter(b => b.status === 'paid').map(bill => (
                    <div key={bill.id} className="flex items-center p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{bill.name}</p>
                        <p className="text-xs text-gray-500">Paid on {bill.dueDate}</p>
                      </div>
                      <p className="font-bold">${bill.amount}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'spending' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Spending by Category</h2>
              
              <div className="space-y-6">
                {spending.categories.map((cat, idx) => {
                  const percentage = (cat.amount / cat.budget) * 100;
                  return (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{cat.name}</h3>
                        <span className="text-sm text-gray-600">
                          ${cat.amount.toFixed(2)} / ${cat.budget.toFixed(2)}
                        </span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full transition-all duration-500"
                          style={{
                            width: `${Math.min(percentage, 100)}%`,
                            backgroundColor: percentage > 90 ? '#ef4444' : cat.color
                          }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {percentage > 100 
                          ? `${(percentage - 100).toFixed(0)}% over budget`
                          : `${(100 - percentage).toFixed(0)}% remaining`
                        }
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">This Month</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">Total Spent</span>
                    <span className="text-2xl font-bold text-gray-900">$1,512.68</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <span className="text-gray-700">Total Budget</span>
                    <span className="text-2xl font-bold text-green-600">$2,000.00</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <span className="text-gray-700">Remaining</span>
                    <span className="text-2xl font-bold text-purple-600">$487.32</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Insights</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm font-semibold text-blue-900">📊 Trending Up</p>
                    <p className="text-xs text-gray-600 mt-1">Your shopping spending increased 23% this month</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm font-semibold text-green-900">💰 Great Job!</p>
                    <p className="text-xs text-gray-600 mt-1">You're saving 24% more than last month</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm font-semibold text-orange-900">⚠️ Watch Out</p>
                    <p className="text-xs text-gray-600 mt-1">Food spending is approaching your limit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'savings' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Savings Goals</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {savingsGoals.map(goal => {
                  const percentage = (goal.current / goal.target) * 100;
                  return (
                    <div key={goal.id} className="p-6 border-2 border-gray-200 rounded-xl hover:border-blue-300 transition">
                      <div className="text-center mb-4">
                        <span className="text-5xl">{goal.icon}</span>
                        <h3 className="font-bold text-lg mt-3">{goal.name}</h3>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-semibold">{percentage.toFixed(0)}%</span>
                        </div>
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Saved</span>
                        <span className="font-bold text-xl">${goal.current.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm mt-1">
                        <span className="text-gray-600">Goal</span>
                        <span className="font-semibold">${goal.target.toFixed(2)}</span>
                      </div>
                      
                      <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
                        Add Funds
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl shadow-lg p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Smart Savings Assistant</h3>
                  <p className="text-green-100 mb-4">We analyze your spending and automatically save spare change.</p>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-3xl font-bold">$127.50</p>
                      <p className="text-sm text-green-100">Saved This Month</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold">$2,450</p>
                      <p className="text-sm text-green-100">Total Saved</p>
                    </div>
                  </div>
                </div>
                <Target className="w-32 h-32 opacity-20" />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}