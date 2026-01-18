import { useState } from "react";
import { FaCreditCard, FaPlus, FaHistory, FaCog, FaBell, FaQrcode,FaLock,FaEye,FaEyeSlash,FaCopy,FaShieldAlt,FaChartLine,FaExchangeAlt,FaArrowUp,FaArrowDown,FaSearch,FaFilter,FaDownload,FaWallet,FaPiggyBank,FaUniversity,FaPaypal,FaMobileAlt,FaTimes
} from "react-icons/fa";
import { RiVisaLine } from "react-icons/ri";
import { SiMastercard } from "react-icons/si";

type VirtualCard = {
  id: number;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
  balance: number;
  currency: string;
  type: 'visa' | 'mastercard' | 'PayPal' | 'Momo' | 'UBA';
  isActive: boolean;
  spendingLimit?: number;
  cardColor: string;
  cardName?: string;
};

type Transaction = {
  id: number;
  description: string;
  amount: number;
  date: string;
  type: 'credit' | 'debit';
  merchant: string;
  category: string;
  status: 'completed' | 'pending' | 'failed';
};

const UserDashboard = () => {
  const [cards, setCards] = useState<VirtualCard[]>([
    {
      id: 1,
      cardNumber: "4234 5678 9012 3456",
      cardHolder: "MAFOPA CLARENCE",
      expiryDate: "10/28",
      cvv: "123",
      balance: 1500000,
      currency: "CFA",
      type: 'visa',
      isActive: true,
      spendingLimit: 5000000,
      cardColor: "from-cyan-500 to-blue-600",
      cardName: "Personal Visa"
    },
    {
      id: 2,
      cardNumber: "5523 4567 8901 2345",
      cardHolder: "MAFOPA CLARENCE",
      expiryDate: "10/30",
      cvv: "456",
      balance: 1000000,
      currency: "CFA",
      type: 'mastercard',
      isActive: true,
      spendingLimit: 3000000,
      cardColor: "from-purple-500 to-pink-600",
      cardName: "Business Mastercard"
    },
    {
      id: 3,
      cardNumber: "mafopa.clarence@email.com",
      cardHolder: "MAFOPA CLARENCE",
      expiryDate: "N/A",
      cvv: "N/A",
      balance: 500000,
      currency: "USD",
      type: 'PayPal',
      isActive: true,
      cardColor: "from-blue-500 to-cyan-600",
      cardName: "PayPal Account"
    },
    {
      id: 4,
      cardNumber: "+237 677 890 123",
      cardHolder: "MAFOPA CLARENCE",
      expiryDate: "N/A",
      cvv: "N/A",
      balance: 750000,
      currency: "CFA",
      type: 'Momo',
      isActive: true,
      cardColor: "from-green-500 to-emerald-600",
      cardName: "MTN Mobile Money"
    },
    {
      id: 5,
      cardNumber: "10340012345678",
      cardHolder: "MAFOPA CLARENCE",
      expiryDate: "N/A",
      cvv: "N/A",
      balance: 3200000,
      currency: "CFA",
      type: 'UBA',
      isActive: true,
      spendingLimit: 10000000,
      cardColor: "from-red-500 to-orange-600",
      cardName: "UBA Savings Account"
    }
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, description: "Netflix Subscription", amount: 15000, date: "2024-01-15", type: 'debit', merchant: "Netflix", category: "Entertainment", status: 'completed' },
    { id: 2, description: "Freelance Payment", amount: 1200000, date: "2024-01-14", type: 'credit', merchant: "Upwork", category: "Income", status: 'completed' },
    { id: 3, description: "Amazon Purchase", amount: 80000, date: "2024-01-13", type: 'debit', merchant: "Amazon", category: "Shopping", status: 'completed' },
    { id: 4, description: "Canva Pro", amount: 5000, date: "2024-01-12", type: 'debit', merchant: "Canva", category: "Productivity", status: 'completed' },
    { id: 5, description: "Spotify Premium", amount: 2500, date: "2024-01-11", type: 'debit', merchant: "Spotify", category: "Entertainment", status: 'completed' },
    { id: 6, description: "Bank Transfer", amount: 500000, date: "2024-01-10", type: 'credit', merchant: "UBA", category: "Transfer", status: 'pending' },
  ]);

  const [showCardNumber, setShowCardNumber] = useState<number | null>(null);
  const [showCVV, setShowCVV] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'cards' | 'transactions' | 'analytics'>('overview');
  const [notificationCount, setNotificationCount] = useState(3);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [newCardForm, setNewCardForm] = useState({
    cardType: 'visa' as VirtualCard['type'],
    currency: 'CFA',
    spendingLimit: 5000000,
    cardName: ''
  });

  // Calculate totals
  const totalBalance = cards.reduce((total, card) => total + card.balance, 0);
  const monthlySpending = transactions
    .filter(t => t.type === 'debit' && t.status === 'completed')
    .reduce((total, t) => total + t.amount, 0);

  const toggleCardNumber = (cardId: number) => {
    setShowCardNumber(showCardNumber === cardId ? null : cardId);
  };

  const toggleCVV = (cardId: number) => {
    setShowCVV(showCVV === cardId ? null : cardId);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const freezeCard = (cardId: number) => {
    setCards(cards.map(card => 
      card.id === cardId ? { ...card, isActive: !card.isActive } : card
    ));
  };

  const deleteCard = (cardId: number) => {
    if (window.confirm("Are you sure you want to delete this card?")) {
      setCards(cards.filter(card => card.id !== cardId));
    }
  };

  const getPaymentMethodIcon = (type: VirtualCard['type']) => {
    switch(type) {
      case 'visa':
        return <RiVisaLine size={40} />;
      case 'mastercard':
        return <SiMastercard size={40} />;
      case 'PayPal':
        return <FaPaypal size={40} />;
      case 'Momo':
        return <FaMobileAlt size={40} />;
      case 'UBA':
        return <FaUniversity size={40} />;
      default:
        return <FaCreditCard size={40} />;
    }
  };

  const getPaymentMethodName = (type: VirtualCard['type']) => {
    switch(type) {
      case 'visa':
        return 'VISA';
      case 'mastercard':
        return 'Mastercard';
      case 'PayPal':
        return 'PayPal';
      case 'Momo':
        return 'Mobile Money';
      case 'UBA':
        return 'UBA Account';
      default:
        return type;
    }
  };

  const generateCardNumber = (type: VirtualCard['type']): string => {
    switch(type) {
      case 'visa':
        return `4${Math.floor(100 + Math.random() * 900)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`;
      case 'mastercard':
        return `5${Math.floor(100 + Math.random() * 900)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`;
      case 'PayPal':
        return `user${Math.floor(1000 + Math.random() * 9000)}@example.com`;
      case 'Momo':
        const prefixes = ['677', '655', '699', '650'];
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        return `+237 ${prefix} ${Math.floor(100000 + Math.random() * 900000)}`;
      case 'UBA':
        return `1034${Math.floor(10000000000 + Math.random() * 90000000000)}`;
      default:
        return '';
    }
  };

  const getCardColor = (type: VirtualCard['type']): string => {
    const colors: Record<VirtualCard['type'], string> = {
      'visa': 'from-cyan-500 to-blue-600',
      'mastercard': 'from-purple-500 to-pink-600',
      'PayPal': 'from-blue-500 to-cyan-600',
      'Momo': 'from-green-500 to-emerald-600',
      'UBA': 'from-red-500 to-orange-600'
    };
    return colors[type];
  };

  const handleAddCard = () => {
    const expiryMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const expiryYear = Math.floor(Math.random() * 5) + 28;
    
    const newCard: VirtualCard = {
      id: cards.length + 1,
      cardNumber: generateCardNumber(newCardForm.cardType),
      cardHolder: "MAFOPA CLARENCE",
      expiryDate: ['visa', 'mastercard'].includes(newCardForm.cardType) ? 
        `${expiryMonth}/${expiryYear}` : "N/A",
      cvv: ['visa', 'mastercard'].includes(newCardForm.cardType) ? 
        String(Math.floor(100 + Math.random() * 900)) : "N/A",
      balance: Math.floor(Math.random() * 5000000),
      currency: newCardForm.currency,
      type: newCardForm.cardType,
      isActive: true,
      spendingLimit: ['visa', 'mastercard', 'UBA'].includes(newCardForm.cardType) ? 
        newCardForm.spendingLimit : undefined,
      cardColor: getCardColor(newCardForm.cardType),
      cardName: newCardForm.cardName || `${getPaymentMethodName(newCardForm.cardType)} Card`
    };

    setCards([...cards, newCard]);
    setShowAddCardModal(false);
    
    // Reset form
    setNewCardForm({
      cardType: 'visa',
      currency: 'CFA',
      spendingLimit: 5000000,
      cardName: ''
    });
    
    alert(`${getPaymentMethodName(newCardForm.cardType)} added successfully!`);
  };

  const formatCardNumber = (number: string, showFull: boolean, type: VirtualCard['type']) => {
    if (showFull) return number;
    
    if (type === 'PayPal') {
      const [username, domain] = number.split('@');
      if (username.length > 4) {
        return `${username.substring(0, 4)}...@${domain}`;
      }
      return number;
    }
    
    if (type === 'Momo') {
      const parts = number.split(' ');
      if (parts.length >= 3) {
        return `${parts[0]} ${parts[1]} ***${parts[2].slice(-3)}`;
      }
      return number;
    }
    
    if (type === 'UBA') {
      if (number.length > 8) {
        return `${number.substring(0, 4)}...${number.substring(number.length - 4)}`;
      }
      return number;
    }
    
    // For visa/mastercard
    const lastFour = number.slice(-4);
    return `**** **** **** ${lastFour}`;
  };

  const formatCurrency = (amount: number, currency: string) => {
    if (currency === 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
      }).format(amount);
    }
    
    // For CFA/FRS
    return `${amount.toLocaleString()} CFA`;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Entertainment': 'bg-pink-500',
      'Income': 'bg-green-500',
      'Shopping': 'bg-blue-500',
      'Productivity': 'bg-indigo-500',
      'Transfer': 'bg-purple-500',
      'Utilities': 'bg-yellow-500',
      'Food & Drink': 'bg-orange-500',
      'Travel': 'bg-teal-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch(status) {
      case 'completed': return 'bg-green-500/30 text-green-300';
      case 'pending': return 'bg-yellow-500/30 text-yellow-300';
      case 'failed': return 'bg-red-500/30 text-red-300';
      default: return 'bg-gray-500/30 text-gray-300';
    }
  };

  const renderAddCardModal = () => {
    if (!showAddCardModal) return null;

    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 w-full max-w-md border border-white/20">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Add New Card</h3>
            <button 
              onClick={() => setShowAddCardModal(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaTimes size={24} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-gray-300 text-sm mb-2 block">Card Type</label>
              <select 
                value={newCardForm.cardType}
                onChange={(e) => setNewCardForm({...newCardForm, cardType: e.target.value as VirtualCard['type']})}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              >
                <option value="visa" className="bg-gray-800">VISA Card</option>
                <option value="mastercard" className="bg-gray-800">Mastercard</option>
                <option value="PayPal" className="bg-gray-800">PayPal Account</option>
                <option value="Momo" className="bg-gray-800">Mobile Money</option>
                <option value="UBA" className="bg-gray-800">UBA Account</option>
              </select>
            </div>

            <div>
              <label className="text-gray-300 text-sm mb-2 block">Card Name (Optional)</label>
              <input 
                type="text"
                value={newCardForm.cardName}
                onChange={(e) => setNewCardForm({...newCardForm, cardName: e.target.value})}
                placeholder="e.g., Personal Visa Card"
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              />
            </div>

            <div>
              <label className="text-gray-300 text-sm mb-2 block">Currency</label>
              <select 
                value={newCardForm.currency}
                onChange={(e) => setNewCardForm({...newCardForm, currency: e.target.value})}
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              >
                <option value="CFA" className="bg-gray-800">CFA Franc</option>
                <option value="USD" className="bg-gray-800">US Dollar</option>
                <option value="EUR" className="bg-gray-800">Euro</option>
                <option value="Cedis" className="bg-gray-800">Cedis</option>
                <option value="Naira" className="bg-gray-800">Naira</option>
              </select>
            </div>

            {['visa', 'mastercard', 'UBA'].includes(newCardForm.cardType) && (
              <div>
                <label className="text-gray-300 text-sm mb-2 block">Spending Limit</label>
                <input 
                  type="number"
                  value={newCardForm.spendingLimit}
                  onChange={(e) => setNewCardForm({...newCardForm, spendingLimit: parseInt(e.target.value)})}
                  min="1000"
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                />
              </div>
            )}

            <div className="pt-4">
              <button 
                onClick={handleAddCard}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl"
              >
                Create Card
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900">
      {/* Top Navigation */}
      <nav className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl">
                <FaCreditCard className="text-white text-lg" />
              </div>
              <h1 className="text-white text-2xl font-bold">VCARD<span className="text-cyan-300">APP</span></h1>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
                <FaBell size={20} />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                  MC
                </div>
                <div>
                  <p className="text-white font-medium">Mafopa Clarence</p>
                  <p className="text-gray-400 text-sm">Premium User</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold text-white">Welcome back, Clarence!</h2>
              <p className="text-gray-300 mt-2">Manage your virtual cards and transactions</p>
            </div>
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-xl">
                <FaPlus /> <span>Add Funds</span>
              </button>
              <button 
                onClick={() => setNotificationCount(0)}
                className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 border border-white/20"
              >
                <FaDownload /> <span>Export Statements</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Balance</p>
                <p className="text-3xl font-bold text-white mt-2">{formatCurrency(totalBalance, 'CFA')}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <FaWallet size={24} className="text-white" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-green-400 text-sm flex items-center">
                <FaArrowUp className="mr-1" /> +15.5% from last month
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Monthly Spending</p>
                <p className="text-3xl font-bold text-white mt-2">{formatCurrency(monthlySpending, 'CFA')}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                <FaChartLine size={24} className="text-white" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-red-400 text-sm flex items-center">
                <FaArrowDown className="mr-1" /> -21% from last month
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active Cards</p>
                <p className="text-3xl font-bold text-white mt-2">{cards.length}</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <FaCreditCard size={24} className="text-white" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-cyan-400 text-sm">
                {cards.filter(c => c.isActive).length} enabled
              </p>
            </div>
          </div>
        </div>

        {/* Virtual Cards Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white">Your Payment Methods</h3>
            <div className="flex space-x-2">
              <button 
                onClick={() => setShowAddCardModal(true)}
                className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                <FaPlus /> <span>Add New Card</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => (
              <div 
                key={card.id}
                className={`bg-gradient-to-br ${card.cardColor} rounded-2xl p-6 text-white transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-2xl relative`}
              >
                {card.cardName && (
                  <div className="absolute top-4 left-4 bg-black/20 px-2 py-1 rounded-lg text-xs">
                    {card.cardName}
                  </div>
                )}
                
                <button 
                  onClick={() => deleteCard(card.id)}
                  className="absolute top-4 right-4 p-1 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  title="Delete card"
                >
                  <FaTimes size={16} />
                </button>

                <div className="flex justify-between items-start mb-12">
                  <div className="mt-6">
                    <p className="text-sm opacity-80">
                      {card.type === 'PayPal' ? 'Digital Wallet' : 
                       card.type === 'Momo' ? 'Mobile Money' : 
                       card.type === 'UBA' ? 'Bank Account' : 'Virtual Card'}
                    </p>
                    <p className="text-xl font-bold mt-1">{getPaymentMethodName(card.type)}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getPaymentMethodIcon(card.type)}
                    <span className={`px-2 py-1 rounded-lg text-xs ${card.isActive ? 'bg-green-500/30' : 'bg-red-500/30'}`}>
                      {card.isActive ? 'Active' : 'Frozen'}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-sm opacity-80 mb-2">
                    {card.type === 'PayPal' ? 'Email' : 
                     card.type === 'Momo' ? 'Phone Number' : 
                     card.type === 'UBA' ? 'Account Number' : 'Card Number'}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-mono tracking-wider">
                      {formatCardNumber(card.cardNumber, showCardNumber === card.id, card.type)}
                    </p>
                    {(card.type === 'visa' || card.type === 'mastercard') && (
                      <button 
                        onClick={() => toggleCardNumber(card.id)}
                        className="text-white/70 hover:text-white transition-colors"
                      >
                        {showCardNumber === card.id ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    )}
                  </div>
                </div>

                {(card.type === 'visa' || card.type === 'mastercard') && (
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <p className="text-sm opacity-80 mb-1">Card Holder</p>
                      <p className="font-medium">{card.cardHolder}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-80 mb-1">Expires</p>
                      <p className="font-medium">{card.expiryDate}</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-80 mb-1">CVV</p>
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">
                          {showCVV === card.id ? card.cvv : '***'}
                        </p>
                        <button 
                          onClick={() => toggleCVV(card.id)}
                          className="text-white/70 hover:text-white transition-colors"
                        >
                          {showCVV === card.id ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-6 border-t border-white/20">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm opacity-80">Balance</p>
                      <p className="text-2xl font-bold">{formatCurrency(card.balance, card.currency)}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => copyToClipboard(card.cardNumber)}
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                        title={`Copy ${card.type === 'PayPal' ? 'email' : card.type === 'Momo' ? 'phone number' : card.type === 'UBA' ? 'account number' : 'card number'}`}
                      >
                        <FaCopy size={16} />
                      </button>
                      <button 
                        onClick={() => freezeCard(card.id)}
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                        title={card.isActive ? "Freeze card" : "Unfreeze card"}
                      >
                        <FaLock size={16} />
                      </button>
                      <button 
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                        title="Show QR Code"
                      >
                        <FaQrcode size={16} />
                      </button>
                    </div>
                  </div>
                  {card.spendingLimit && (
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Spending Limit</span>
                        <span>{formatCurrency(card.spendingLimit, card.currency)}</span>
                      </div>
                      <div className="w-full bg-white/30 rounded-full h-2">
                        <div 
                          className="bg-white h-2 rounded-full"
                          style={{ width: `${Math.min((card.balance / card.spendingLimit) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white">Recent Transactions</h3>
            <div className="flex space-x-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search transactions..."
                  className="bg-white/10 border border-white/20 rounded-xl py-2 px-4 pl-10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
                />
                <FaSearch className="absolute left-3 top-3 text-gray-400" />
              </div>
              <button className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 border border-white/20">
                <FaFilter /> <span>Filter</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-3 text-gray-400 font-medium">Description</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Commerce</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Category</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Date</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-lg ${getCategoryColor(transaction.category)} flex items-center justify-center mr-3`}>
                          {transaction.type === 'credit' ? (
                            <FaArrowDown className="text-white" />
                          ) : (
                            <FaArrowUp className="text-white" />
                          )}
                        </div>
                        <div>
                          <p className="text-white font-medium">{transaction.description}</p>
                          <p className="text-gray-400 text-sm">{transaction.type === 'credit' ? 'Credit' : 'Debit'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-white">{transaction.merchant}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${getCategoryColor(transaction.category)} text-white`}>
                        {transaction.category}
                      </span>
                    </td>
                    <td className="py-4 text-gray-300">{transaction.date}</td>
                    <td className={`py-4 font-medium ${transaction.type === 'credit' ? 'text-green-400' : 'text-red-400'}`}>
                      {transaction.type === 'credit' ? '+' : '-'}{formatCurrency(transaction.amount, 'CFA')}
                    </td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(transaction.status)}`}>
                        {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-center">
            <button className="text-cyan-300 hover:text-cyan-200 transition-colors duration-300 font-semibold">
              View All Transactions →
            </button>
          </div>
        </div>


      </div>

      {/* Add Card Modal */}
      {renderAddCardModal()}
    </div>
  );
};

export default UserDashboard;