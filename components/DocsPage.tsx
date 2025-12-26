
import React from 'react';
import { BookOpen, AlertTriangle, ListChecks } from 'lucide-react';

const DocsPage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Card 1 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
          <BookOpen />
        </div>
        <h3 className="text-xl font-bold mb-4 text-slate-800">Card 1：数据格式说明</h3>
        <ul className="space-y-3">
          {[
            '“CSV 格式”：所有数据必须以标准逗号分隔符保存为 .csv 文本文件。',
            '“字段名在第一行”：文件首行应为列标题，方便系统识别特征维度。',
            '“目标变量 label”：必须包含一个名为 price 或 label 的连续型数值列。',
            '“编码格式 UTF-8”：非英文字符需使用 UTF-8 编码，防止中文出现乱码。',
            '“不可含有合并单元格”：数据集应为整齐的矩阵结构，不应存在 Excel 合并项。'
          ].map((item, i) => (
            <li key={i} className="flex items-start text-slate-600 text-sm leading-relaxed">
              <span className="text-blue-500 font-bold mr-2">{i + 1}.</span> {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Card 2 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
          <ListChecks />
        </div>
        <h3 className="text-xl font-bold mb-4 text-slate-800">Card 2：操作流程说明</h3>
        <div className="space-y-6">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Step 1：准备阶段</div>
            <p className="text-sm text-slate-600 mb-2">确保文件完整，上传符合规范的CSV文件。</p>
            <p className="text-sm text-slate-600">检查自动生成的统计报告，确认字段数和样本量无误。</p>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Step 2：配置阶段</div>
            <p className="text-sm text-slate-600 mb-2">在下拉菜单中选择最适合业务场景的模型算法。</p>
            <p className="text-sm text-slate-600">调整相应超参数，平衡训练速度与模型精度。</p>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Step 3：评估阶段</div>
            <p className="text-sm text-slate-600 mb-2">观察 MSE 指标，判断模型是否存在过拟合风险。</p>
            <p className="text-sm text-slate-600">点击导出按钮下载详细的分析结果，用于后续汇报。</p>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-6">
          <AlertTriangle />
        </div>
        <h3 className="text-xl font-bold mb-4 text-slate-800">Card 3：常见错误</h3>
        <div className="space-y-4">
          {[
            { q: '缺失值', e: '数据集中包含空字段', s: '在上传前使用 Pandas 进行均值填充或删除空行。' },
            { q: '目标变量', e: '找不到名为 label 的列', s: '请重命名 CSV 中的目标预测列为 label 即可。' },
            { q: '文件格式不符', e: '上传了 .xlsx 或 .txt 文件', s: '请将原始数据另存为 .csv 编码的通用表格格式。' },
            { q: '数据量过小', e: '样本量少于 50 条', s: '增加数据采样规模，至少提供 100 条以上样本进行训练。' }
          ].map((item, i) => (
            <div key={i} className="p-3 bg-slate-50 rounded-lg border-l-4 border-amber-400">
              <div className="text-sm font-bold text-slate-800 mb-1">错误原因：{item.q}</div>
              <div className="text-xs text-slate-500 mb-1">具体表现：{item.e}</div>
              <div className="text-xs text-amber-700 font-medium">解决方式：{item.s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DocsPage;
