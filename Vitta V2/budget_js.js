const { useState, useEffect } = React;

// Subscription tiers
const SUBSCRIPTION_TIERS = {
  FREE: 'free',
  BASIC: 'basic',
  PLUS: 'plus',
  PREMIUM: 'premium'
};

const TIER_FEATURES = {
  free: {
    name: 'Silver',
    price: 0,
    features: [
      'Transaction tracking',
      'Bank API integration',
      'Advanced analytics',
      'Budget categories',
      'Spending insights',
      'Goal setting'
    ]
  },
  basic: {
    name: 'Gold',
    price: 5,
    features: [
      'Everything in Silver',
      'AI Financial Advisor',
      'Smart recommendations',
      'Savings optimization'
    ]
  },
  plus: {
    name: 'Platinum',
    price: 50,
    features: [
      'Everything in Gold',
      'Bespoke Personal Advisor',
      'One-on-one consultations',
      'Custom financial planning',
      'Investment strategy',
      'Priority support'
    ]
  },
  premium: {
    name: 'Palladium',
    price: 'Invite Only',
    features: [
      'Everything in Platinum',
      'Tax Sheltering Strategies',
      'International Investment Consulting',
      'Sector Hedging Strategies',
      'Advanced Risk Management',
      '24/7 Dedicated Relationship Manager',
      'Custom designed investment products'
    ]
  }
};

// Icon components
const Icon = ({ name, className = "", size = 24 }) => {
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
  return React.createElement('i', {
    'data-lucide': name,
    className: className,
    style: { width: size, height: size }
  });
};

function BudgetApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('login');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' });
  const [transactions, setTransactions] = useState([]);
  const [bankConnected, setBankConnected] = useState(false);
  const [bankApiKey, setBankApiKey] = useState('');
  const [showApiDialog, setShowApiDialog] = useState(false);
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [showAdvisorDialog, setShowAdvisorDialog] = useState(false);

  const [users, setUsers] = useState([
    { id: 1, name: 'Demo User', email: 'demo@example.com', password: 'demo123', tier: SUBSCRIPTION_TIERS.FREE }
  ]);

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email === loginForm.email && u.password === loginForm.password);
    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
      setView('dashboard');
      setLoginForm({ email: '', password: '' });
    } else {
      alert('Invalid credentials. Try demo@example.com / demo123');
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (users.find(u => u.email === signupForm.email)) {
      alert('Email already exists');
      return;
    }
    const newUser = {
      id: users.length + 1,
      name: signupForm.name,
      email: signupForm.email,
      password: signupForm.password,
      tier: SUBSCRIPTION_TIERS.FREE
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setIsLoggedIn(true);
    setView('dashboard');
    setSignupForm({ name: '', email: '', password: '' });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setView('login');
    setTransactions([]);
    setBankConnected(false);
    setAiMessages([]);
  };

  const hasFeatureAccess = (feature) => {
    if (!currentUser) return false;
    
    const tierLevel = {
      free: 0,
      basic: 1,
      plus: 2,
      premium: 3
    };
    
    const requiredLevel = {
      'basicTracking': 0,
      'bankApi': 0,
      'analytics': 0,
      'aiAdvisor': 1,
      'bespokeAdvisor': 2
    };
    
    return tierLevel[currentUser.tier] >= requiredLevel[feature];
  };

  const upgradeTier = (newTier) => {
    if (!currentUser) return;
    
    const confirmed = window.confirm(
      `Upgrade to ${TIER_FEATURES[newTier].name} for $${TIER_FEATURES[newTier].price}/month?`
    );
    
    if (confirmed) {
      const updatedUser = { ...currentUser, tier: newTier };
      setCurrentUser(updatedUser);
      setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
      alert(`Successfully upgraded to ${TIER_FEATURES[newTier].name}!`);
    }
  };

  const connectBankApi = () => {
    setShowApiDialog(true);
  };

  const submitBankApiKey = () => {
    if (bankApiKey.length < 10) {
      alert('Please enter a valid API key');
      return;
    }
    
    setBankConnected(true);
    setShowApiDialog(false);
    
    const mockTransactions = [
      { id: 1, date: '2024-11-20', description: 'Grocery Store', amount: -85.32, category: 'Food' },
      { id: 2, date: '2024-11-19', description: 'Salary Deposit', amount: 3000.00, category: 'Income' },
      { id: 3, date: '2024-11-18', description: 'Electric Bill', amount: -120.45, category: 'Utilities' },
      { id: 4, date: '2024-11-17', description: 'Restaurant', amount: -45.20, category: 'Dining' },
      { id: 5, date: '2024-11-16', description: 'Gas Station', amount: -52.00, category: 'Transportation' },
      { id: 6, date: '2024-11-15', description: 'Netflix Subscription', amount: -15.99, category: 'Entertainment' }
    ];
    
    setTransactions(mockTransactions);
    alert('Successfully connected to bank API!');
  };

  const addManualTransaction = () => {
    const description = prompt('Transaction description:');
    const amount = parseFloat(prompt('Amount (negative for expenses):'));
    const category = prompt('Category:');
    
    if (description && !isNaN(amount) && category) {
      const newTransaction = {
        id: transactions.length + 1,
        date: new Date().toISOString().split('T')[0],
        description,
        amount,
        category
      };
      setTransactions([newTransaction, ...transactions]);
    }
  };

  const sendAiMessage = () => {
    if (!aiInput.trim()) return;
    
    if (!hasFeatureAccess('aiAdvisor')) {
      alert('AI Financial Advisor is available in Basic, Plus, and Premium plans');
      setView('subscription');
      return;
    }
    
    const userMessage = { role: 'user', content: aiInput };
    setAiMessages([...aiMessages, userMessage]);
    setAiInput('');
    setIsAiTyping(true);
    
    setTimeout(() => {
      const responses = [
        "Based on your spending patterns, I notice you're spending 25% of your income on dining out. Consider reducing this to 15% to save an additional $300/month.",
        "Your grocery expenses are well-managed! You're spending $85 per trip, which is below the national average. Keep up the good work!",
        "I've analyzed your utility bills. Your electric bill has increased by 15% compared to last month. Consider energy-saving measures to reduce costs.",
        "Great news! You've maintained a consistent savings rate of 20%. At this rate, you'll reach your emergency fund goal in 8 months.",
        "I recommend setting up automatic transfers of $200/week to your savings account. This will help you save $10,400 annually without thinking about it."
      ];
      
      const aiResponse = {
        role: 'ai',
        content: responses[Math.floor(Math.random() * responses.length)]
      };
      
      setAiMessages(prev => [...prev, aiResponse]);
      setIsAiTyping(false);
    }, 1500);
  };

  const openBespokeAdvisor = () => {
    if (!hasFeatureAccess('bespokeAdvisor')) {
      alert('Bespoke Personal Advisor is available in the Plus and Premium plan');
      setView('subscription');
      return;
    }
    setShowAdvisorDialog(true);
  };

  const calculateStats = () => {
    const totalIncome = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0));
    const netCashFlow = totalIncome - totalExpenses;
    
    return { totalIncome, totalExpenses, netCashFlow };
  };

  const stats = calculateStats();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-8 fade-in">
          <div className="flex items-center justify-center mb-6">
            <Icon name="dollar-sign" size={48} className="text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800 ml-2">BudgetPro</h1>
          </div>
          
          <div className="flex mb-6 border-b">
            <button
              onClick={() => setView('login')}
              className={`flex-1 py-2 ${view === 'login' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
            >
              Login
            </button>
            <button
              onClick={() => setView('signup')}
              className={`flex-1 py-2 ${view === 'signup' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'}`}
            >
              Sign Up
            </button>
          </div>

          {view === 'login' ? (
            <div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </button>
              <p className="text-sm text-gray-500 mt-4 text-center">
                Demo: demo@example.com / demo123
              </p>
            </div>
          ) : (
            <div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={signupForm.name}
                  onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={signupForm.email}
                  onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  value={signupForm.password}
                  onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleSignup(e)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                onClick={handleSignup}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Icon name="dollar-sign" size={32} className="text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800 ml-2">BudgetPro</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setView('dashboard')}
              className={`px-4 py-2 rounded ${view === 'dashboard' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setView('advisor')}
              className={`px-4 py-2 rounded ${view === 'advisor' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Advisor
            </button>
            <button
              onClick={() => setView('subscription')}
              className={`px-4 py-2 rounded ${view === 'subscription' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              Subscription
            </button>
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded">
              <Icon name="user" size={16} />
              <span className="text-sm">{currentUser?.name}</span>
              <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                {TIER_FEATURES[currentUser?.tier]?.name}
              </span>
            </div>
            <button onClick={handleLogout} className="text-gray-600 hover:text-red-600">
              <Icon name="log-out" size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {view === 'dashboard' && (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="stat-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Total Income</span>
                  <Icon name="trending-up" size={20} className="text-green-600" />
                </div>
                <p className="text-3xl font-bold text-green-600">${stats.totalIncome.toFixed(2)}</p>
              </div>
              
              <div className="stat-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Total Expenses</span>
                  <Icon name="trending-down" size={20} className="text-red-600" />
                </div>
                <p className="text-3xl font-bold text-red-600">${stats.totalExpenses.toFixed(2)}</p>
              </div>
              
              <div className="stat-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Net Cash Flow</span>
                  <Icon name="dollar-sign" size={20} className="text-blue-600" />
                </div>
                <p className={`text-3xl font-bold ${stats.netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${stats.netCashFlow.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow card-hover">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="trending-up" size={32} className="text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Transaction Tracking</h3>
                <p className="text-gray-600 text-sm mb-4">Track your income and expenses</p>
                <button
                  onClick={addManualTransaction}
                  className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                >
                  Add Transaction
                </button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow card-hover">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="credit-card" size={32} className="text-blue-600" />
                  {bankConnected && <span className="badge badge-success">Connected</span>}
                </div>
                <h3 className="text-lg font-semibold mb-2">Bank Integration</h3>
                <p className="text-gray-600 text-sm mb-4">Connect your bank account via API</p>
                <button
                  onClick={connectBankApi}
                  className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                  {bankConnected ? 'Reconnect' : 'Connect Bank'}
                </button>
              </div>

              <div className="bg-white p-6 rounded-lg shadow card-hover">
                <div className="flex items-center justify-between mb-4">
                  <Icon name="pie-chart" size={32} className="text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Advanced Analytics</h3>
                <p className="text-gray-600 text-sm mb-4">Detailed insights and predictions</p>
                <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition">
                  View Analytics
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b flex items-center justify-between">
                <h3 className="text-lg font-semibold">Recent Transactions</h3>
                <Icon name="list" size={20} />
              </div>
              <div className="p-6">
                {transactions.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No transactions yet. Add one manually or connect your bank.</p>
                ) : (
                  <div className="space-y-3">
                    {transactions.map(t => (
                      <div key={t.id} className="transaction-item flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${t.amount >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                            <Icon name={t.amount >= 0 ? 'arrow-down-left' : 'arrow-up-right'} size={20} className={t.amount >= 0 ? 'text-green-600' : 'text-red-600'} />
                          </div>
                          <div>
                            <p className="font-semibold">{t.description}</p>
                            <p className="text-sm text-gray-500">{t.date} • {t.category}</p>
                          </div>
                        </div>
                        <p className={`font-bold text-lg ${t.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {t.amount >= 0 ? '+' : ''}{t.amount.toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {view === 'advisor' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6 card-hover relative">
              {!hasFeatureAccess('aiAdvisor') && (
                <div className="feature-lock">
                  <div className="text-center">
                    <Icon name="lock" size={48} className="text-gray-400 mx-auto mb-2" />
                    <p className="text-lg font-semibold text-gray-600">Basic Plan Required</p>
                    <button
                      onClick={() => setView('subscription')}
                      className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                    >
                      Upgrade Now
                    </button>
                  </div>
                </div>
              )}
              <div className="flex items-center mb-4">
                <Icon name="bot" size={32} className="text-blue-600 mr-3" />
                <h3 className="text-xl font-bold">AI Financial Advisor</h3>
              </div>
              <p className="text-gray-600 mb-4">Get instant AI-powered financial advice and recommendations</p>
              
              <div className="h-96 overflow-y-auto mb-4 border rounded-lg p-4 bg-gray-50">
                {aiMessages.length === 0 ? (
                  <p className="text-gray-400 text-center mt-20">Start a conversation with your AI advisor</p>
                ) : (
                  <div className="space-y-3">
                    {aiMessages.map((msg, idx) => (
                      <div key={idx} className={msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                        <div className={msg.role === 'user' ? 'message-user' : 'message-ai'}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                    {isAiTyping && (
                      <div className="flex justify-start">
                        <div className="message-ai">
                          <div className="typing-indicator">
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                            <div className="typing-dot"></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendAiMessage()}
                  placeholder="Ask about your finances..."
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  disabled={!hasFeatureAccess('aiAdvisor')}
                />
                <button
                  onClick={sendAiMessage}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                  disabled={!hasFeatureAccess('aiAdvisor')}
                >
                  <Icon name="send" size={20} />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 card-hover relative">
              {!hasFeatureAccess('bespokeAdvisor') && (
                <div className="feature-lock">
                  <div className="text-center">
                    <Icon name="lock" size={48} className="text-gray-400 mx-auto mb-2" />
                    <p className="text-lg font-semibold text-gray-600">Premium Plan Required</p>
                    <button
                      onClick={() => setView('subscription')}
                      className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
                    >
                      Upgrade to Premium
                    </button>
                  </div>
                </div>
              )}
              <div className="flex items-center mb-4">
                <Icon name="user-check" size={32} className="text-purple-600 mr-3" />
                <h3 className="text-xl font-bold">Bespoke Personal Advisor</h3>
              </div>
              <p className="text-gray-600 mb-6">Schedule one-on-one consultations with certified financial advisors</p>
              
              <div className="space-y-4 mb-6">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold mb-2">What you get:</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <Icon name="check" size={16} className="text-purple-600 mr-2 mt-1" />
                      <span>Personalized financial planning sessions</span>
                    </li>
                    <li className="flex items-start">
                      <Icon name="check" size={16} className="text-purple-600 mr-2 mt-1" />
                      <span>Custom investment strategy development</span>
                    </li>
                    <li className="flex items-start">
                      <Icon name="check" size={16} className="text-purple-600 mr-2 mt-1" />
                      <span>Tax optimization recommendations</span>
                    </li>
                    <li className="flex items-start">
                      <Icon name="check" size={16} className="text-purple-600 mr-2 mt-1" />
                      <span>Retirement and estate planning</span>
                    </li>
                    <li className="flex items-start">
                      <Icon name="check" size={16} className="text-purple-600 mr-2 mt-1" />
                      <span>24/7 priority support access</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <button
                onClick={openBespokeAdvisor}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-semibold"
                disabled={!hasFeatureAccess('bespokeAdvisor')}
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        )}

        {view === 'subscription' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Choose Your Plan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(TIER_FEATURES).map(([tier, details]) => (
                <div
                  key={tier}
                  className={`bg-white rounded-lg shadow-lg p-6 card-hover ${
                    currentUser?.tier === tier ? 'ring-2 ring-blue-600' : ''
                  }`}
                >
                  <h3 className="text-2xl font-bold mb-2">{details.name}</h3>
                  <p className="text-4xl font-bold text-blue-600 mb-6">
                    ${details.price}
                    <span className="text-lg text-gray-500">/mo</span>
                  </p>
                  <ul className="space-y-3 mb-6">
                    {details.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Icon name="check" size={20} className="text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {currentUser?.tier === tier ? (
                    <button className="w-full bg-gray-300 text-gray-600 py-2 rounded-lg cursor-not-allowed">
                      Current Plan
                    </button>
                  ) : (
                    <button
                      onClick={() => upgradeTier(tier)}
                      className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      {tier === SUBSCRIPTION_TIERS.FREE ? 'Downgrade' : 'Upgrade'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showApiDialog && (
        <div className="modal-overlay">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Connect Bank API</h3>
            <p className="text-gray-600 mb-4">
              Enter your bank's API key to automatically sync transactions.
            </p>
            <input
              type="text"
              value={bankApiKey}
              onChange={(e) => setBankApiKey(e.target.value)}
              placeholder="Enter API key..."
              className="w-full px-4 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowApiDialog(false);
                  setBankApiKey('');
                }}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={submitBankApiKey}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Connect
              </button>
            </div>
          </div>
        </div>
      )}

      {showAdvisorDialog && (
        <div className="modal-overlay">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full mx-4">
            <h3 className="text-2xl font-bold mb-4">Schedule Your Consultation</h3>
            <p className="text-gray-600 mb-6">
              Book a personalized session with one of our certified financial advisors.
            </p>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-gray-700 mb-2">Preferred Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Preferred Time</label>
                <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600">
                  <option>9:00 AM</option>
                  <option>10:00 AM</option>
                  <option>11:00 AM</option>
                  <option>1:00 PM</option>
                  <option>2:00 PM</option>
                  <option>3:00 PM</option>
                  <option>4:00 PM</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Topic of Discussion</label>
                <textarea
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  rows="3"
                  placeholder="What would you like to discuss?"
                ></textarea>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowAdvisorDialog(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Consultation scheduled! Our advisor will contact you shortly.');
                  setShowAdvisorDialog(false);
                }}
                className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
              >
                Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<BudgetApp />);