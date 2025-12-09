import React, { useState } from 'react';
import { Settings, Plus, Edit, Trash2, Save, X, BookOpen, Clock, Users, Brain, School, Filter } from 'lucide-react';

const initialStrategies = [
  {
    id: '1',
    name: 'Visual Learning Path',
    type: 'visual',
    resources: ['Video tutorials', 'Mind maps', 'Interactive diagrams'],
    recommendedHours: 3,
    courseTypes: ['Programming', 'Mathematics']
  },
  {
    id: '2',
    name: 'Reading & Practice',
    type: 'reading',
    resources: ['Textbooks', 'Online documentation', 'Practice exercises'],
    recommendedHours: 2,
    courseTypes: ['Theory', 'Literature']
  }
];

const AdminLearningStrategy = () => {
  const [strategies, setStrategies] = useState(initialStrategies);
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filter, setFilter] = useState('all');

  const [newStrategy, setNewStrategy] = useState({
    name: '',
    type: 'visual',
    resources: [],
    recommendedHours: 2,
    courseTypes: []
  });

  const handleAddStrategy = () => {
    const strategy = {
      ...newStrategy,
      id: Date.now().toString()
    };
    setStrategies([...strategies, strategy]);
    setShowAddForm(false);
    setNewStrategy({
      name: '',
      type: 'visual',
      resources: [],
      recommendedHours: 2,
      courseTypes: []
    });
  };

  const handleDeleteStrategy = (id) => {
    setStrategies(strategies.filter(s => s.id !== id));
  };

  const handleUpdateStrategy = (id, updatedStrategy) => {
    setStrategies(strategies.map(s =>
      s.id === id ? { ...s, ...updatedStrategy } : s
    ));
    setEditingId(null);
  };

  const filteredStrategies = filter === 'all'
    ? strategies
    : strategies.filter(s => s.type === filter);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Settings className="text-white" size={24} />
              <h2 className="text-2xl font-bold text-white">Learning Strategy Management</h2>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              Add Strategy
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Filter Section */}
          <div className="mb-6 flex items-center gap-3">
            <Filter size={20} className="text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border-gray-300 rounded-lg shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-200"
            >
              <option value="all">All Types</option>
              <option value="visual">Visual</option>
              <option value="auditory">Auditory</option>
              <option value="reading">Reading</option>
              <option value="kinesthetic">Kinesthetic</option>
            </select>
          </div>

          {/* Add Strategy Form */}
          {showAddForm && (
            <div className="mb-6 bg-purple-50 p-4 rounded-lg animate-fadeIn">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Strategy Name</label>
                  <input
                    type="text"
                    value={newStrategy.name}
                    onChange={(e) => setNewStrategy({ ...newStrategy, name: e.target.value })}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    value={newStrategy.type}
                    onChange={(e) => setNewStrategy({ ...newStrategy, type: e.target.value })}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-200"
                  >
                    <option value="visual">Visual</option>
                    <option value="auditory">Auditory</option>
                    <option value="reading">Reading</option>
                    <option value="kinesthetic">Kinesthetic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Resources (comma-separated)</label>
                  <input
                    type="text"
                    value={newStrategy.resources.join(', ')}
                    onChange={(e) => setNewStrategy({ ...newStrategy, resources: e.target.value.split(',').map(r => r.trim()) })}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Recommended Hours</label>
                  <input
                    type="number"
                    value={newStrategy.recommendedHours}
                    onChange={(e) => setNewStrategy({ ...newStrategy, recommendedHours: parseInt(e.target.value) })}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-200"
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddStrategy}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <Save size={20} />
                  Save Strategy
                </button>
              </div>
            </div>
          )}

          {/* Strategy Cards */}
          <div className="space-y-4">
            {filteredStrategies.map((strategy) => (
              <div key={strategy.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                {editingId === strategy.id ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={strategy.name}
                      onChange={(e) => handleUpdateStrategy(strategy.id, { name: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring focus:ring-purple-200"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditingId(null)}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        <X size={20} />
                      </button>
                      <button
                        onClick={() => handleUpdateStrategy(strategy.id, strategy)}
                        className="text-green-600 hover:text-green-800"
                      >
                        <Save size={20} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <School className="text-purple-500" size={20} />
                        {strategy.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingId(strategy.id)}
                          className="text-gray-500 hover:text-gray-700 transition-colors"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDeleteStrategy(strategy.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Brain size={16} className="text-purple-500" />
                        <span>Type: {strategy.type}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock size={16} className="text-purple-500" />
                        <span>{strategy.recommendedHours} hours recommended</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <BookOpen size={16} className="text-purple-500" />
                        <span>Resources:</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {strategy.resources.map((resource, index) => (
                          <span
                            key={index}
                            className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs"
                          >
                            {resource}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLearningStrategy;
