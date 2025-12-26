
import React, { useState } from 'react';
import { Upload, Database, BarChart3, Settings2, Play, Download, CheckCircle2 } from 'lucide-react';
import { StepType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: '0-100w', count: 120 },
  { name: '100-200w', count: 350 },
  { name: '200-300w', count: 420 },
  { name: '300-400w', count: 210 },
  { name: '400-500w', count: 80 },
  { name: '500w+', count: 45 },
];

const WorkflowPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState<StepType>(StepType.DATA_PREP);
  const [isTraining, setIsTraining] = useState(false);
  const [modelType, setModelType] = useState('linear');

  const Tab = ({ id, icon: Icon, label }: { id: StepType, icon: any, label: string }) => (
    <button
      onClick={() => setActiveStep(id)}
      className={`flex items-center px-6 py-4 border-b-2 transition-all ${
        activeStep === id 
          ? 'border-blue-600 text-blue-600 bg-blue-50/50' 
          : 'border-transparent text-slate-400 hover:text-slate-600'
      }`}
    >
      <Icon className="w-5 h-5 mr-2" />
      <span className="font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex border-b border-slate-200 overflow-x-auto">
          <Tab id={StepType.DATA_PREP} icon={Database} label="Step 1 — 数据准备" />
          <Tab id={StepType.MODEL_CONFIG} icon={Settings2} label="Step 2 — 模型设置" />
          <Tab id={StepType.RESULTS} icon={BarChart3} label="Step 3 — 预测结果" />
        </div>

        <div className="p-8">
          {activeStep === StepType.DATA_PREP && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Block A */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                  <Upload className="text-blue-600 w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-slate-800 underline decoration-blue-500 decoration-2 underline-offset-4">区块 A：文件上传区</h3>
                <input type="file" id="csv-upload" className="hidden" />
                <label htmlFor="csv-upload" className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-medium shadow-md transition-all">
                  上传 CSV 文件
                </label>
                <p className="mt-4 text-sm text-slate-500 max-w-xs">
                  本工具目前仅支持 CSV 格式，请确认第一行为字段名。
                </p>
              </div>

              {/* Card 2: Block B */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-lg mb-4 text-slate-800 border-l-4 border-blue-600 pl-3">区块 B：数据概览区</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-600 font-medium">字段数量：</span>
                    <span className="font-bold text-blue-600">12</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-600 font-medium">样本数量：</span>
                    <span className="font-bold text-blue-600">1000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-600 font-medium">缺失值检查结果：</span>
                    <span className="text-emerald-600 font-semibold flex items-center">
                      <CheckCircle2 size={16} className="mr-1" /> 未发现明显缺失值
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 3: Block C */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm md:col-span-2">
                <h3 className="font-bold text-lg mb-4 text-slate-800 border-l-4 border-blue-600 pl-3">区块 C：图表占位区</h3>
                <div className="h-64 w-full bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip cursor={{fill: 'rgba(59, 130, 246, 0.1)'}} />
                      <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-700 italic">
                  此处未来可放折线图或直方图，目前只展示占位内容。示例图类型：样本分布直方图。
                </div>
              </div>

              {/* Card 4: Block D */}
              <div className="p-6 bg-slate-800 text-slate-100 rounded-2xl shadow-xl md:col-span-2">
                <h3 className="font-bold text-lg mb-4 text-white border-l-4 border-blue-400 pl-3">区块 D：数据说明区</h3>
                <p className="leading-relaxed">
                  Step 1 的目标是确认数据格式并检查基本状况。系统会自动扫描所有上传文件的字段格式是否符合机器学习算法的读取规范。
                  如果发现存在缺失值，系统会标记为“待处理”以提醒您进行必要的数据清洗。
                  请务必确认目标变量（label）在数据集中明确存在，通常应为数值型价格字段。
                  在正式建模之前，应先完成基本的数据清洗工作，确保所有特征值的相关性得到初步验证。
                </p>
              </div>
            </div>
          )}

          {activeStep === StepType.MODEL_CONFIG && (
            <div className="max-w-3xl mx-auto space-y-8">
              {/* Block A */}
              <div className="space-y-4">
                <h3 className="font-bold text-xl text-slate-800 border-l-4 border-blue-600 pl-3">区块 A：模型选择</h3>
                <select 
                  value={modelType}
                  onChange={(e) => setModelType(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                >
                  <option value="logistic">逻辑回归 (Logistic Regression)</option>
                  <option value="linear">线性回归 (Linear Regression)</option>
                  <option value="random_forest">随机森林回归 (Random Forest Regressor)</option>
                </select>
              </div>

              {/* Block B */}
              <div className="space-y-4">
                <h3 className="font-bold text-xl text-slate-800 border-l-4 border-blue-600 pl-3">区块 B：参数说明</h3>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    { name: '学习率 (Learning Rate)', desc: '用于控制模型权重更新的步长，较小的值有助于模型更平稳地收敛。' },
                    { name: '迭代次数 (Epochs)', desc: '模型完整遍历整个训练数据集的次数，影响学习深度。' },
                    { name: '正则化强度 (Alpha)', desc: '用于防止模型过拟合，通过给损失函数增加一个惩罚项来实现。' }
                  ].map((param, i) => (
                    <div key={i} className="p-4 bg-slate-50 border-l-4 border-slate-300 rounded-r-xl">
                      <div className="font-bold text-slate-700 mb-1">参数名称：{param.name}</div>
                      <div className="text-slate-500 text-sm">作用说明：{param.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Block C */}
              <div className="pt-6 border-t border-slate-100 flex flex-col items-center">
                <button 
                  onClick={() => {
                    setIsTraining(true);
                    setTimeout(() => {
                      setIsTraining(false);
                      setActiveStep(StepType.RESULTS);
                    }, 2000);
                  }}
                  disabled={isTraining}
                  className={`w-full md:w-64 py-3 rounded-xl font-bold text-lg flex items-center justify-center transition-all ${
                    isTraining ? 'bg-slate-200 text-slate-500' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
                  }`}
                >
                  {isTraining ? '正在训练...' : <><Play className="mr-2 fill-current" size={20} /> 开始训练模型</>}
                </button>
                <p className="mt-3 text-slate-400 text-sm">点击后将根据所选模型与参数进行训练（目前为示意功能）。</p>
              </div>
            </div>
          )}

          {activeStep === StepType.RESULTS && (
            <div className="max-w-4xl mx-auto space-y-10">
              {/* Block A */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 bg-blue-600 text-white rounded-3xl shadow-xl flex flex-col items-center text-center">
                  <div className="text-blue-100 font-medium mb-1">均方误差 (MSE)</div>
                  <div className="text-5xl font-black mb-4">0.0248</div>
                  <div className="text-xs text-blue-200">越低代表预测误差越小</div>
                </div>
                <div className="p-8 bg-slate-800 text-white rounded-3xl shadow-xl flex flex-col items-center text-center">
                  <div className="text-slate-400 font-medium mb-1">平均绝对误差 (MAE)</div>
                  <div className="text-5xl font-black mb-4">12.5k</div>
                  <div className="text-xs text-slate-500 text-center">
                    预测结果通常属于回归任务，故展示 MSE 与 MAE 等性能指标。
                  </div>
                </div>
              </div>

              {/* Block B & C */}
              <div className="flex flex-col items-center gap-6">
                <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all">
                  <Download size={20} /> 导出预测报告 (CSV)
                </button>
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-amber-800 text-center max-w-lg">
                  报告内容为示意，不包含真实计算逻辑。预测过程涉及复杂的分布式计算与特征工程，仅做界面演示。
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkflowPage;
