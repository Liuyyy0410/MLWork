
import React, { useState } from 'react';
import { Save, RefreshCcw } from 'lucide-react';

const SettingsPage: React.FC = () => {
  const [split, setSplit] = useState(80);
  const [seed, setSeed] = useState(42);
  const [defaultModel, setDefaultModel] = useState('linear');

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-8 text-slate-800">系统运行参数设置</h2>
        
        <div className="space-y-8">
          {/* Setting Item 1 */}
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800">「训练集 / 测试集比例」</h3>
                <p className="text-sm text-slate-500 mt-1">设置用于训练的数据占比，推荐比例通常在 70% 到 80% 之间。</p>
              </div>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg font-bold">{split}%</span>
            </div>
            <input 
              type="range" 
              min="50" 
              max="95" 
              step="5"
              value={split}
              onChange={(e) => setSplit(parseInt(e.target.value))}
              className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Setting Item 2 */}
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-800">「随机种子 (random seed)」</h3>
              <p className="text-sm text-slate-500 mt-1">控制算法随机性以保证实验可重复性，固定数值将使训练结果稳定。</p>
            </div>
            <input 
              type="number" 
              value={seed}
              onChange={(e) => setSeed(parseInt(e.target.value))}
              className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-mono"
            />
          </div>

          {/* Setting Item 3 */}
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-slate-800">「默认模型选择」</h3>
              <p className="text-sm text-slate-500 mt-1">配置系统启动时优先加载的基础模型，提升常规业务场景下的处理效率。</p>
            </div>
            <div className="flex gap-4">
              {['linear', 'logistic', 'random_forest'].map((m) => (
                <button
                  key={m}
                  onClick={() => setDefaultModel(m)}
                  className={`flex-1 py-3 px-4 rounded-xl border font-semibold transition-all ${
                    defaultModel === m 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200' 
                      : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
                  }`}
                >
                  {m === 'linear' ? '线性回归' : m === 'logistic' ? '逻辑回归' : '随机森林'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex gap-4 pt-8 border-t border-slate-100">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98]">
            <Save size={20} /> 保存当前配置
          </button>
          <button className="px-6 border-2 border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-600 rounded-2xl transition-all">
            <RefreshCcw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
