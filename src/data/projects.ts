
import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'data-cleaning',
    title: '数据清洗实战',
    description: '掌握 Pandas 数据清洗的核心技能，包括处理缺失值、重复值、异常值等关键步骤。',
    difficulty: 'beginner',
    duration: 30,
    emoji: '🧹',
    dataset: 'retail_orders.csv',
    initialCode: `import pandas as pd

# 读取数据
df = pd.read_csv('retail_orders.csv')

# 查看基本信息
print("数据形状:", df.shape)
print("\\n数据前5行:")
print(df.head())

# 检查缺失值
print("\\n缺失值统计:")
print(df.isnull().sum())

# 删除重复值
df_clean = df.drop_duplicates()

print("\\n清洗完成！")
`,
    badge: { name: '数据清洗专家', emoji: '🧼' },
    questions: [
      {
        id: 'dc1',
        question: '在 Pandas 中，哪个方法用于检查 DataFrame 中的缺失值？',
        options: ['df.check_null()', 'df.isnull()', 'df.missing()', 'df.na()'],
        correctAnswer: 1,
        explanation: 'isnull() 方法返回一个布尔值 DataFrame，其中缺失值位置为 True'
      },
      {
        id: 'dc2',
        question: '以下哪个方法可以删除包含缺失值的行？',
        options: ['df.drop()', 'df.remove_null()', 'df.dropna()', 'df.clean()'],
        correctAnswer: 2,
        explanation: 'dropna() 方法用于删除包含缺失值的行或列'
      },
      {
        id: 'dc3',
        question: '如何用平均值填充缺失值？',
        options: ['df.fill_mean()', 'df.fillna(df.mean())', 'df.replace_null(df.mean())', 'df.clean_mean()'],
        correctAnswer: 1,
        explanation: 'fillna() 方法可以用指定值填充缺失值，df.mean() 返回各列的平均值'
      },
      {
        id: 'dc4',
        question: '哪个方法用于检测和删除重复行？',
        options: ['df.delete_duplicates()', 'df.drop_duplicates()', 'df.unique()', 'df.remove_dupes()'],
        correctAnswer: 1,
        explanation: 'drop_duplicates() 方法用于删除重复行，默认保留第一次出现的'
      },
      {
        id: 'dc5',
        question: '以下哪个是处理异常值常用的方法？',
        options: ['IQR 方法', '线性回归', '聚类分析', '决策树'],
        correctAnswer: 0,
        explanation: 'IQR（四分位数间距）方法是识别和处理异常值的常用统计方法'
      },
      {
        id: 'dc6',
        question: 'df.astype() 方法的作用是什么？',
        options: ['更改列名', '更改数据类型', '计算统计量', '筛选数据'],
        correctAnswer: 1,
        explanation: 'astype() 方法用于将列的数据类型转换为指定类型'
      },
      {
        id: 'dc7',
        question: '如何检查 DataFrame 的数据类型？',
        options: ['df.types()', 'df.dtypes', 'df.info()', 'df.data_types()'],
        correctAnswer: 1,
        explanation: 'df.dtypes 返回每列的数据类型信息'
      },
      {
        id: 'dc8',
        question: '以下哪个方法可以替换特定的值？',
        options: ['df.change()', 'df.replace()', 'df.swap()', 'df.update()'],
        correctAnswer: 1,
        explanation: 'replace() 方法用于替换 DataFrame 中的特定值'
      },
      {
        id: 'dc9',
        question: 'df.dropna(subset=[\'col1\']) 的作用是？',
        options: ['删除 col1 列', '只删除 col1 中有缺失值的行', '填充 col1 的缺失值', '重命名 col1'],
        correctAnswer: 1,
        explanation: 'subset 参数指定只检查特定列中的缺失值'
      },
      {
        id: 'dc10',
        question: '数据清洗的主要目的是什么？',
        options: ['增加数据量', '提高数据质量', '加快计算速度', '减少存储空间'],
        correctAnswer: 1,
        explanation: '数据清洗的主要目的是提高数据质量，确保分析结果的准确性'
      }
    ]
  },
  {
    id: 'group-aggregation',
    title: '分组聚合分析',
    description: '学习使用 Pandas 进行数据分组和聚合操作，从多个维度分析数据。',
    difficulty: 'beginner',
    duration: 30,
    emoji: '📊',
    dataset: 'retail_orders.csv',
    initialCode: `import pandas as pd

# 读取数据
df = pd.read_csv('retail_orders.csv')

# 按类别分组统计
category_stats = df.groupby('category').agg({
    'sales': ['sum', 'mean', 'count'],
    'quantity': 'sum'
}).round(2)

print("类别销售统计:")
print(category_stats)

# 按月份分组
df['date'] = pd.to_datetime(df['date'])
df['month'] = df['date'].dt.month
monthly_sales = df.groupby('month')['sales'].sum()

print("\\n月度销售统计:")
print(monthly_sales)
`,
    badge: { name: '分组大师', emoji: '📈' },
    questions: [
      {
        id: 'ga1',
        question: '在 Pandas 中，哪个方法用于数据分组？',
        options: ['df.split()', 'df.group()', 'df.groupby()', 'df.group_by()'],
        correctAnswer: 2,
        explanation: 'groupby() 方法用于按指定列对数据进行分组'
      },
      {
        id: 'ga2',
        question: 'agg() 方法的作用是什么？',
        options: ['添加新列', '聚合分组后的数据', '筛选数据', '排序数据'],
        correctAnswer: 1,
        explanation: 'agg() 方法用于对分组后的数据应用聚合函数'
      },
      {
        id: 'ga3',
        question: '以下哪个不是常用的聚合函数？',
        options: ['sum', 'mean', 'count', 'filter'],
        correctAnswer: 3,
        explanation: 'filter 是筛选方法，不是聚合函数'
      },
      {
        id: 'ga4',
        question: '如何同时对不同列应用不同的聚合函数？',
        options: ['使用多个 groupby', '使用 agg() 字典参数', '使用 apply()', '无法实现'],
        correctAnswer: 1,
        explanation: 'agg() 接受字典参数，可以为不同列指定不同的聚合函数'
      },
      {
        id: 'ga5',
        question: 'df.groupby(\'A\')[\'B\'].sum() 的作用是？',
        options: ['按 A 分组后计算 B 的总和', '计算 A 和 B 的总和', '按 B 分组后计算 A 的总和', '只计算 B 的总和'],
        correctAnswer: 0,
        explanation: '先按 A 列分组，然后对 B 列求和'
      },
      {
        id: 'ga6',
        question: 'reset_index() 方法在分组后使用的目的是？',
        options: ['重置列名', '将索引转换为列', '重置行号', '删除索引'],
        correctAnswer: 1,
        explanation: 'reset_index() 将分组后的索引转换为普通列'
      },
      {
        id: 'ga7',
        question: '以下哪个方法可以对分组后的数据应用自定义函数？',
        options: ['agg()', 'apply()', 'map()', 'transform()'],
        correctAnswer: 1,
        explanation: 'apply() 方法可以对分组后的数据应用自定义函数'
      },
      {
        id: 'ga8',
        question: 'df.groupby([\'A\', \'B\']) 表示什么？',
        options: ['按 A 或 B 分组', '先按 A 分组再按 B 分组', '同时按 A 和 B 分组', '按 A 和 B 的和分组'],
        correctAnswer: 2,
        explanation: '可以传递列表实现多列分组'
      },
      {
        id: 'ga9',
        question: 'describe() 方法返回什么？',
        options: ['数据描述', '描述性统计信息', '数据类型', '缺失值数量'],
        correctAnswer: 1,
        explanation: 'describe() 返回数据的描述性统计信息，如均值、标准差、四分位数等'
      },
      {
        id: 'ga10',
        question: 'cumsum() 方法的作用是什么？',
        options: ['计算累积和', '计算均值', '计算标准差', '计算中位数'],
        correctAnswer: 0,
        explanation: 'cumsum() 计算累计求和，常用于时间序列分析'
      }
    ]
  },
  {
    id: 'market-basket',
    title: '购物篮分析',
    description: '通过分析顾客的购买行为，发现商品之间的关联关系。',
    difficulty: 'intermediate',
    duration: 45,
    emoji: '🛒',
    dataset: 'market_basket.csv',
    initialCode: `import pandas as pd
from collections import defaultdict

# 读取数据
df = pd.read_csv('market_basket.csv')

# 查看数据
print("购物篮数据:")
print(df.head())

# 简单的商品共现分析
item_pairs = defaultdict(int)

for _, row in df.iterrows():
    items = row['items'].split(',')
    for i in range(len(items)):
        for j in range(i+1, len(items)):
            pair = tuple(sorted([items[i], items[j]]))
            item_pairs[pair] += 1

# 显示最常见的商品组合
print("\\n最常见的商品组合:")
sorted_pairs = sorted(item_pairs.items(), key=lambda x: x[1], reverse=True)
for pair, count in sorted_pairs[:10]:
    print(f"{pair}: {count}次")
`,
    badge: { name: '购物篮分析师', emoji: '🛍️' },
    questions: [
      {
        id: 'mb1',
        question: '购物篮分析的主要目的是什么？',
        options: ['预测销售额', '发现商品关联关系', '管理库存', '优化价格'],
        correctAnswer: 1,
        explanation: '购物篮分析用于发现顾客购买行为中的商品关联规律'
      },
      {
        id: 'mb2',
        question: '什么是 Apriori 算法？',
        options: ['排序算法', '关联规则挖掘算法', '聚类算法', '分类算法'],
        correctAnswer: 1,
        explanation: 'Apriori 是经典的关联规则挖掘算法，用于购物篮分析'
      },
      {
        id: 'mb3',
        question: '支持度 (Support) 表示什么？',
        options: ['商品受欢迎程度', '规则出现的频率', '规则的置信度', '商品价格'],
        correctAnswer: 1,
        explanation: '支持度表示项集在数据集中出现的频率'
      },
      {
        id: 'mb4',
        question: '置信度 (Confidence) 的计算公式是？',
        options: ['P(B|A) = P(A∩B)/P(A)', 'P(A) * P(B)', 'P(A) + P(B)', 'P(A|B) = P(A∩B)/P(B)'],
        correctAnswer: 0,
        explanation: '置信度表示购买 A 的顾客同时购买 B 的概率'
      },
      {
        id: 'mb5',
        question: '提升度 (Lift) > 1 表示什么？',
        options: ['负相关', '正相关', '无关联', '独立事件'],
        correctAnswer: 1,
        explanation: '提升度大于1表示商品之间存在正相关关系'
      },
      {
        id: 'mb6',
        question: '以下哪个指标用于衡量规则的重要性？',
        options: ['支持度', '置信度', '提升度', '以上都是'],
        correctAnswer: 3,
        explanation: '支持度、置信度和提升度都是评估关联规则的重要指标'
      },
      {
        id: 'mb7',
        question: '什么是频繁项集？',
        options: ['经常一起购买的商品组合', '价格最高的商品', '销量最大的商品', '库存最多的商品'],
        correctAnswer: 0,
        explanation: '频繁项集是指出现频率超过最小支持度阈值的商品组合'
      },
      {
        id: 'mb8',
        question: '购物篮分析在零售中有什么应用？',
        options: ['商品推荐', '货架摆放', '促销活动', '以上都是'],
        correctAnswer: 3,
        explanation: '购物篮分析可应用于商品推荐、货架优化和促销策略制定'
      },
      {
        id: 'mb9',
        question: '如何计算两个商品的共现次数？',
        options: ['统计同时包含两个商品的订单数', '相加两个商品的销量', '相乘两个商品的销量', '计算相关性'],
        correctAnswer: 0,
        explanation: '共现次数是指同时包含两个商品的订单数量'
      },
      {
        id: 'mb10',
        question: '为什么要使用 sorted() 处理商品组合？',
        options: ['为了美观', '避免重复计数（A,B 和 B,A）', '提高计算速度', '便于存储'],
        correctAnswer: 1,
        explanation: '排序可以确保 (A,B) 和 (B,A) 被视为同一组合'
      }
    ]
  },
  {
    id: 'customer-clustering',
    title: '客户聚类分析',
    description: '使用聚类分析将客户分成不同的群体，制定差异化营销策略。',
    difficulty: 'intermediate',
    duration: 45,
    emoji: '👥',
    dataset: 'customer_features.csv',
    initialCode: `import pandas as pd
import numpy as np

# 读取数据
df = pd.read_csv('customer_features.csv')

print("客户特征数据:")
print(df.head())

# 简单的客户分段
# 基于消费金额和购买频率
df['segment'] = pd.cut(
    df['total_spent'],
    bins=[0, 100, 500, 1000, np.inf],
    labels=['新客户', '普通客户', '重要客户', 'VIP客户']
)

segment_stats = df.groupby('segment').agg({
    'total_spent': 'mean',
    'purchase_count': 'mean',
    'customer_id': 'count'
}).round(2)

print("\\n客户分段统计:")
print(segment_stats)
`,
    badge: { name: '客户洞察专家', emoji: '🎯' },
    questions: [
      {
        id: 'cc1',
        question: '聚类分析属于哪种学习类型？',
        options: ['监督学习', '无监督学习', '半监督学习', '强化学习'],
        correctAnswer: 1,
        explanation: '聚类是无监督学习，不需要标签，自动发现数据中的模式'
      },
      {
        id: 'cc2',
        question: 'K-Means 算法的核心思想是什么？',
        options: ['基于密度聚类', '基于层次聚类', '基于距离的划分聚类', '基于网格的聚类'],
        correctAnswer: 2,
        explanation: 'K-Means 是基于距离的划分聚类算法，将数据分为 K 个簇'
      },
      {
        id: 'cc3',
        question: 'RFM 模型中的 R 代表什么？',
        options: ['Recency（最近购买时间）', 'Revenue（收入）', 'Retention（留存）', 'Return（退货）'],
        correctAnswer: 0,
        explanation: 'RFM 代表 Recency（最近购买）、Frequency（购买频率）、Monetary（消费金额）'
      },
      {
        id: 'cc4',
        question: '如何选择 K-Means 的 K 值？',
        options: ['随机选择', '使用肘部法则', '固定为5', '等于数据维度'],
        correctAnswer: 1,
        explanation: '肘部法则通过观察不同 K 值的误差平方和来选择最优 K'
      },
      {
        id: 'cc5',
        question: '客户细分的目的是什么？',
        options: ['减少客户数量', '制定差异化营销策略', '降低成本', '增加销量'],
        correctAnswer: 1,
        explanation: '客户细分帮助企业针对不同客户群体制定个性化策略'
      },
      {
        id: 'cc6',
        question: '以下哪个不是常见的客户细分方法？',
        options: ['RFM 分析', 'K-Means 聚类', '决策树分类', '线性回归'],
        correctAnswer: 3,
        explanation: '线性回归是预测方法，不是客户细分方法'
      },
      {
        id: 'cc7',
        question: 'pd.cut() 方法的作用是什么？',
        options: ['切割字符串', '将连续数据分段', '删除数据', '排序数据'],
        correctAnswer: 1,
        explanation: 'pd.cut() 将连续数值分成离散的区间'
      },
      {
        id: 'cc8',
        question: '什么是客户生命周期价值 (CLV)？',
        options: ['客户当前价值', '客户未来价值的总和', '客户平均购买金额', '客户购买频率'],
        correctAnswer: 1,
        explanation: 'CLV 是客户在整个关系周期内为企业带来的总价值'
      },
      {
        id: 'cc9',
        question: 'DBSCAN 算法的特点是什么？',
        options: ['需要指定 K 值', '可以发现任意形状的簇', '基于层次聚类', '计算速度最快'],
        correctAnswer: 1,
        explanation: 'DBSCAN 可以发现任意形状的簇，不需要预先指定簇的数量'
      },
      {
        id: 'cc10',
        question: '为什么需要对数据进行标准化处理？',
        options: ['为了美观', '确保不同特征具有相同尺度', '减少数据量', '提高准确率'],
        correctAnswer: 1,
        explanation: '标准化确保不同量纲的特征在聚类时具有相同的权重'
      }
    ]
  },
  {
    id: 'data-visualization',
    title: '数据可视化',
    description: '学习使用 Matplotlib 进行数据可视化，创建美观的图表。',
    difficulty: 'intermediate',
    duration: 45,
    emoji: '📈',
    dataset: 'retail_orders.csv',
    initialCode: `import pandas as pd
import matplotlib.pyplot as plt

# 读取数据
df = pd.read_csv('retail_orders.csv')

print("数据预览:")
print(df.head())

# 简单的统计分析
category_sales = df.groupby('category')['sales'].sum()

print("\\n按类别销售:")
print(category_sales)

# 创建简单的文本图表
print("\\n类别销售分布:")
for category, sales in category_sales.items():
    bar = '█' * int(sales / 100)
    print(f"{category:10s} | {bar} {sales:.0f}")
`,
    badge: { name: '可视化大师', emoji: '🎨' },
    questions: [
      {
        id: 'dv1',
        question: 'Matplotlib 中创建图表的基本步骤是什么？',
        options: ['直接绘图', '创建 figure → 创建 axes → 绘图', '导入数据 → 绘图', '设置样式 → 绘图'],
        correctAnswer: 1,
        explanation: 'Matplotlib 的标准流程是先创建画布，再创建坐标轴，最后绘图'
      },
      {
        id: 'dv2',
        question: 'plt.plot() 用于绘制什么类型的图？',
        options: ['柱状图', '折线图', '散点图', '饼图'],
        correctAnswer: 1,
        explanation: 'plot() 方法主要用于绘制折线图'
      },
      {
        id: 'dv3',
        question: 'plt.bar() 和 plt.barh() 的区别是什么？',
        options: ['颜色不同', '一个垂直一个水平', '数据类型不同', '没有区别'],
        correctAnswer: 1,
        explanation: 'bar() 绘制垂直柱状图，barh() 绘制水平柱状图'
      },
      {
        id: 'dv4',
        question: '如何为图表添加标题？',
        options: ['plt.title()', 'plt.header()', 'plt.caption()', 'plt.label()'],
        correctAnswer: 0,
        explanation: 'plt.title() 用于添加图表标题'
      },
      {
        id: 'dv5',
        question: 'plt.xlabel() 和 plt.ylabel() 的作用是？',
        options: ['设置坐标轴范围', '添加坐标轴标签', '设置颜色', '添加注释'],
        correctAnswer: 1,
        explanation: '这两个方法分别用于添加 X 轴和 Y 轴的标签'
      },
      {
        id: 'dv6',
        question: 'plt.legend() 的作用是什么？',
        options: ['添加图例', '添加标题', '设置背景色', '保存图表'],
        correctAnswer: 0,
        explanation: 'legend() 方法用于添加图例说明'
      },
      {
        id: 'dv7',
        question: '散点图适合展示什么关系？',
        options: ['时间序列', '类别对比', '两个变量之间的关系', '比例关系'],
        correctAnswer: 2,
        explanation: '散点图适合展示两个数值变量之间的关系和分布'
      },
      {
        id: 'dv8',
        question: 'plt.savefig() 用于什么？',
        options: ['保存图表到文件', '显示图表', '打印图表', '复制图表'],
        correctAnswer: 0,
        explanation: 'savefig() 将图表保存为图片文件'
      },
      {
        id: 'dv9',
        question: 'subplot() 方法的作用是什么？',
        options: ['创建子图', '修改图表样式', '添加数据标签', '调整坐标轴'],
        correctAnswer: 0,
        explanation: 'subplot() 用于在同一画布上创建多个子图'
      },
      {
        id: 'dv10',
        question: '以下哪个不是常见的图表类型？',
        options: ['折线图', '柱状图', '散点图', '文本图'],
        correctAnswer: 3,
        explanation: '文本图不是标准的可视化图表类型'
      }
    ]
  },
  {
    id: 'ab-testing',
    title: 'A/B 测试分析',
    description: '学习如何进行 A/B 测试分析，评估不同方案的效果差异。',
    difficulty: 'intermediate',
    duration: 45,
    emoji: '🔬',
    dataset: 'ab_test.csv',
    initialCode: `import pandas as pd
import numpy as np

# 读取数据
df = pd.read_csv('ab_test.csv')

print("A/B 测试数据:")
print(df.head())

# 分组统计
group_stats = df.groupby('group').agg({
    'conversion': ['mean', 'sum', 'count'],
    'revenue': 'mean'
}).round(4)

print("\\n分组统计:")
print(group_stats)

# 计算提升率
control_conv = df[df['group'] == 'control']['conversion'].mean()
test_conv = df[df['group'] == 'test']['conversion'].mean()
lift = ((test_conv - control_conv) / control_conv) * 100

print(f"\\n对照组转化率: {control_conv:.2%}")
print(f"测试组转化率: {test_conv:.2%}")
print(f"提升率: {lift:.2f}%")
`,
    badge: { name: 'A/B 测试专家', emoji: '🧪' },
    questions: [
      {
        id: 'ab1',
        question: 'A/B 测试的目的是什么？',
        options: ['比较两个版本的效果', '预测销售额', '分析用户行为', '优化代码'],
        correctAnswer: 0,
        explanation: 'A/B 测试用于比较两个或多个版本的效果差异'
      },
      {
        id: 'ab2',
        question: '对照组 (Control Group) 的作用是什么？',
        options: ['测试新功能', '作为基准比较', '增加样本量', '验证数据'],
        correctAnswer: 1,
        explanation: '对照组作为基准，用于与测试组进行比较'
      },
      {
        id: 'ab3',
        question: '统计显著性的意义是什么？',
        options: ['结果是随机的', '结果很可能不是偶然的', '样本量足够大', '数据完整'],
        correctAnswer: 1,
        explanation: '统计显著性表示结果不太可能是随机因素造成的'
      },
      {
        id: 'ab4',
        question: 'P 值小于 0.05 表示什么？',
        options: ['结果不显著', '结果显著', '数据有误', '需要更多数据'],
        correctAnswer: 1,
        explanation: 'P 值小于 0.05 通常认为结果具有统计显著性'
      },
      {
        id: 'ab5',
        question: '提升率 (Lift) 的计算公式是？',
        options: ['(测试组-对照组)/对照组', '测试组/对照组', '测试组-对照组', '测试组*对照组'],
        correctAnswer: 0,
        explanation: '提升率 = (测试组指标 - 对照组指标) / 对照组指标'
      },
      {
        id: 'ab6',
        question: '如何确定样本量？',
        options: ['随机选择', '使用样本量计算公式', '固定为1000', '越多越好'],
        correctAnswer: 1,
        explanation: '需要根据预期效果大小、显著性水平和功效计算样本量'
      },
      {
        id: 'ab7',
        question: 'A/B 测试的基本步骤是什么？',
        options: ['设计 → 实施 → 分析 → 决策', '分析 → 设计 → 实施 → 决策', '决策 → 设计 → 实施 → 分析', '实施 → 设计 → 分析 → 决策'],
        correctAnswer: 0,
        explanation: '标准流程是先设计实验，然后实施，最后分析并决策'
      },
      {
        id: 'ab8',
        question: '什么是多重比较问题？',
        options: ['比较多个指标', '多次测试导致假阳性率增加', '数据重复', '样本量不足'],
        correctAnswer: 1,
        explanation: '多次测试同一数据集会增加偶然发现"显著"结果的概率'
      },
      {
        id: 'ab9',
        question: '转化率的计算公式是？',
        options: ['转化数/访问数', '访问数/转化数', '转化数*访问数', '转化数+访问数'],
        correctAnswer: 0,
        explanation: '转化率 = 完成目标的用户数 / 总访问用户数'
      },
      {
        id: 'ab10',
        question: '为什么需要随机分配用户？',
        options: ['为了公平', '确保两组用户特征相似', '减少工作量', '便于统计'],
        correctAnswer: 1,
        explanation: '随机分配确保除了测试变量外，两组用户的其他特征相似'
      }
    ]
  },
  {
    id: 'time-series',
    title: '时间序列分析',
    description: '学习时间序列分析的基本方法，发现数据的趋势和季节性模式。',
    difficulty: 'intermediate',
    duration: 45,
    emoji: '⏰',
    dataset: 'time_series_sales.csv',
    initialCode: `import pandas as pd

# 读取数据
df = pd.read_csv('time_series_sales.csv')
df['date'] = pd.to_datetime(df['date'])
df = df.set_index('date')

print("时间序列数据:")
print(df.head())

# 计算移动平均
df['MA7'] = df['sales'].rolling(window=7).mean()
df['MA30'] = df['sales'].rolling(window=30).mean()

print("\\n最近30天数据（含移动平均）:")
print(df.tail(30))

# 简单趋势分析
print("\\n基本统计:")
print(f"总销量: {df['sales'].sum():.0f}")
print(f"日均销量: {df['sales'].mean():.1f}")
print(f"最高销量: {df['sales'].max():.0f}")
print(f"最低销量: {df['sales'].min():.0f}")
`,
    badge: { name: '时间序列大师', emoji: '📅' },
    questions: [
      {
        id: 'ts1',
        question: '时间序列数据的特点是什么？',
        options: ['数据无序', '数据按时间顺序排列', '数据是分类的', '数据是静态的'],
        correctAnswer: 1,
        explanation: '时间序列数据是按时间顺序记录的观测值'
      },
      {
        id: 'ts2',
        question: 'pd.to_datetime() 的作用是什么？',
        options: ['转换为日期时间格式', '转换为字符串', '计算时间差', '提取年份'],
        correctAnswer: 0,
        explanation: 'to_datetime() 将字符串或数字转换为 datetime 格式'
      },
      {
        id: 'ts3',
        question: '移动平均的作用是什么？',
        options: ['增加数据量', '平滑数据，显示趋势', '计算总和', '检测异常值'],
        correctAnswer: 1,
        explanation: '移动平均通过平均最近的几个值来平滑短期波动，显示长期趋势'
      },
      {
        id: 'ts4',
        question: '什么是季节性？',
        options: ['数据每天变化', '数据呈现周期性模式', '数据随机波动', '数据持续增长'],
        correctAnswer: 1,
        explanation: '季节性是指数据在固定周期内重复出现的模式'
      },
      {
        id: 'ts5',
        question: '如何设置时间序列的索引？',
        options: ['df.set_index(\'date\')', 'df.index = \'date\'', 'df.date_index()', 'df.sort(\'date\')'],
        correctAnswer: 0,
        explanation: '使用 set_index() 将日期列设置为索引'
      },
      {
        id: 'ts6',
        question: 'df.resample(\'M\') 的作用是什么？',
        options: ['重新采样为月度数据', '随机采样', '重置索引', '重命名列'],
        correctAnswer: 0,
        explanation: 'resample() 用于时间序列的重采样，\'M\' 表示月度'
      },
      {
        id: 'ts7',
        question: '自相关分析用于检测什么？',
        options: ['数据均值', '数据与自身的相关性', '异常值', '数据分布'],
        correctAnswer: 1,
        explanation: '自相关分析检测时间序列与自身滞后版本的相关性'
      },
      {
        id: 'ts8',
        question: '趋势可以分为哪几种？',
        options: ['上升、下降、平稳', '线性、非线性', '周期性、非周期性', '以上都是'],
        correctAnswer: 3,
        explanation: '趋势可以是上升、下降、平稳的，也可以是线性或非线性的'
      },
      {
        id: 'ts9',
        question: '差分操作的目的是什么？',
        options: ['增加数据量', '使数据平稳', '计算增长率', '删除缺失值'],
        correctAnswer: 1,
        explanation: '差分用于消除趋势，使非平稳序列变得平稳'
      },
      {
        id: 'ts10',
        question: 'ARIMA 模型由哪几部分组成？',
        options: ['AutoRegression + Integrated + MovingAverage', 'Average + Regression + Integration', 'Analysis + Regression + Integration', 'Auto + Regression + Integration + Moving'],
        correctAnswer: 0,
        explanation: 'ARIMA 由自回归(AR)、差分(I)和移动平均(MA)三部分组成'
      }
    ]
  },
  {
    id: 'feature-engineering',
    title: '特征工程',
    description: '学习特征工程的核心技术，提高机器学习模型的性能。',
    difficulty: 'advanced',
    duration: 60,
    emoji: '🔧',
    dataset: 'customer_features.csv',
    initialCode: `import pandas as pd
import numpy as np

# 读取数据
df = pd.read_csv('customer_features.csv')

print("原始数据:")
print(df.head())

# 创建新特征
df['avg_order_value'] = df['total_spent'] / df['purchase_count']
df['recency_score'] = pd.qcut(df['days_since_last_purchase'], 5, labels=[5, 4, 3, 2, 1])
df['frequency_score'] = pd.qcut(df['purchase_count'], 5, labels=[1, 2, 3, 4, 5])
df['monetary_score'] = pd.qcut(df['total_spent'], 5, labels=[1, 2, 3, 4, 5])
df['RFM_score'] = df['recency_score'].astype(int) + df['frequency_score'].astype(int) + df['monetary_score'].astype(int)

print("\\n特征工程后的数据:")
print(df.head())

print("\\nRFM分数分布:")
print(df['RFM_score'].value_counts().sort_index())
`,
    badge: { name: '特征工程师', emoji: '⚙️' },
    questions: [
      {
        id: 'fe1',
        question: '特征工程的目的是什么？',
        options: ['增加数据量', '提高模型性能', '减少计算时间', '简化代码'],
        correctAnswer: 1,
        explanation: '特征工程通过创建更好的特征来提高机器学习模型的性能'
      },
      {
        id: 'fe2',
        question: '什么是特征提取？',
        options: ['从原始数据中创建新特征', '选择重要特征', '删除无用特征', '标准化特征'],
        correctAnswer: 0,
        explanation: '特征提取是从原始数据中创建有意义的新特征'
      },
      {
        id: 'fe3',
        question: 'pd.qcut() 的作用是什么？',
        options: ['按等频分箱', '按等宽分箱', '排序数据', '计算分位数'],
        correctAnswer: 0,
        explanation: 'qcut() 按分位数进行分箱，每个箱中的样本数量大致相等'
      },
      {
        id: 'fe4',
        question: '独热编码 (One-Hot Encoding) 用于处理什么类型的数据？',
        options: ['数值型数据', '分类型数据', '时间数据', '文本数据'],
        correctAnswer: 1,
        explanation: '独热编码将分类变量转换为二进制向量'
      },
      {
        id: 'fe5',
        question: '什么是特征缩放？',
        options: ['调整特征顺序', '将特征缩放到特定范围', '删除特征', '合并特征'],
        correctAnswer: 1,
        explanation: '特征缩放将特征值缩放到特定范围，如 [0,1] 或标准化为均值0方差1'
      },
      {
        id: 'fe6',
        question: '缺失值处理方法有哪些？',
        options: ['删除、填充、预测', '复制、移动、删除', '忽略、跳过、删除', '以上都不是'],
        correctAnswer: 0,
        explanation: '常见的缺失值处理方法包括删除、填充（均值/中位数/众数）和模型预测'
      },
      {
        id: 'fe7',
        question: '特征选择的目的是什么？',
        options: ['增加特征数量', '选择最有信息量的特征', '减少计算复杂度', 'B和C都对'],
        correctAnswer: 3,
        explanation: '特征选择选择最有信息量的特征，减少噪声和计算复杂度'
      },
      {
        id: 'fe8',
        question: '交互特征是什么？',
        options: ['两个或多个特征的组合', '重复的特征', '噪声特征', '文本特征'],
        correctAnswer: 0,
        explanation: '交互特征是通过组合两个或多个原始特征创建的新特征'
      },
      {
        id: 'fe9',
        question: '为什么要进行特征归一化？',
        options: ['为了美观', '确保特征具有相同尺度', '减少数据量', '提高准确率'],
        correctAnswer: 1,
        explanation: '归一化确保不同量纲的特征在模型训练时具有相同的权重'
      },
      {
        id: 'fe10',
        question: '什么是特征交叉？',
        options: ['特征之间的乘法或组合', '特征排序', '特征删除', '特征复制'],
        correctAnswer: 0,
        explanation: '特征交叉是将多个特征组合成新特征，捕捉非线性关系'
      }
    ]
  },
  {
    id: 'anomaly-detection',
    title: '异常值检测',
    description: '学习异常值检测的方法，保证数据质量。',
    difficulty: 'advanced',
    duration: 45,
    emoji: '🎯',
    dataset: 'customer_features.csv',
    initialCode: `import pandas as pd
import numpy as np

# 读取数据
df = pd.read_csv('customer_features.csv')

print("原始数据:")
print(df.head())

# 使用 IQR 方法检测异常值
def detect_outliers_iqr(data, column):
    Q1 = data[column].quantile(0.25)
    Q3 = data[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    outliers = data[(data[column] < lower_bound) | (data[column] > upper_bound)]
    return outliers, lower_bound, upper_bound

# 检测消费金额异常值
outliers, lower, upper = detect_outliers_iqr(df, 'total_spent')

print(f"\\n消费金额异常值检测:")
print(f"正常范围: [{lower:.0f}, {upper:.0f}]")
print(f"发现 {len(outliers)} 个异常值")
print("\\n异常值样本:")
print(outliers[['customer_id', 'total_spent']].head())
`,
    badge: { name: '异常侦探', emoji: '🔍' },
    questions: [
      {
        id: 'ad1',
        question: '什么是异常值？',
        options: ['缺失值', '与大多数数据显著不同的值', '重复值', '错误值'],
        correctAnswer: 1,
        explanation: '异常值是与其他数据点显著不同的观测值'
      },
      {
        id: 'ad2',
        question: 'IQR 方法中，异常值的判断标准是什么？',
        options: ['超出 Q1-1.5*IQR 或 Q3+1.5*IQR', '超出均值±1个标准差', '超出中位数±2', '超出最大值的10%'],
        correctAnswer: 0,
        explanation: 'IQR方法中，异常值定义为小于Q1-1.5*IQR或大于Q3+1.5*IQR的值'
      },
      {
        id: 'ad3',
        question: 'Z-score 方法基于什么统计量？',
        options: ['中位数', '四分位数', '标准差', '极差'],
        correctAnswer: 2,
        explanation: 'Z-score 基于均值和标准差，衡量数据点距离均值有多少个标准差'
      },
      {
        id: 'ad4',
        question: '为什么需要检测异常值？',
        options: ['使数据更美观', '避免影响分析结果', '减少数据量', '提高计算速度'],
        correctAnswer: 1,
        explanation: '异常值可能严重影响统计分析和机器学习模型的结果'
      },
      {
        id: 'ad5',
        question: '以下哪个不是异常值检测方法？',
        options: ['IQR 方法', 'Z-score 方法', '聚类方法', '线性回归'],
        correctAnswer: 3,
        explanation: '线性回归是预测方法，不是异常值检测方法'
      },
      {
        id: 'ad6',
        question: '孤立森林 (Isolation Forest) 是一种什么类型的算法？',
        options: ['监督学习', '无监督学习', '半监督学习', '强化学习'],
        correctAnswer: 1,
        explanation: '孤立森林是无监督的异常值检测算法'
      },
      {
        id: 'ad7',
        question: 'DBSCAN 如何检测异常值？',
        options: ['基于距离', '基于密度', '基于统计', '基于规则'],
        correctAnswer: 1,
        explanation: 'DBSCAN 基于密度检测异常值，低密度区域的点被认为是异常值'
      },
      {
        id: 'ad8',
        question: '处理异常值的方法有哪些？',
        options: ['删除、修正、转换', '复制、移动、删除', '忽略、跳过、删除', '以上都不是'],
        correctAnswer: 0,
        explanation: '常见处理方法包括删除异常值、修正为合理值、或进行数据转换'
      },
      {
        id: 'ad9',
        question: '箱线图可以用来做什么？',
        options: ['展示数据分布和异常值', '展示相关性', '展示时间序列', '展示文本数据'],
        correctAnswer: 0,
        explanation: '箱线图直观展示数据分布和识别异常值'
      },
      {
        id: 'ad10',
        question: '异常值一定是错误数据吗？',
        options: ['是的', '不一定', '总是', '无法确定'],
        correctAnswer: 1,
        explanation: '异常值可能是真实的极端情况，不一定是错误数据，需要业务知识判断'
      }
    ]
  },
  {
    id: 'data-merging',
    title: '多数据集合并',
    description: '学习如何合并多个数据集，整合不同来源的信息。',
    difficulty: 'intermediate',
    duration: 45,
    emoji: '🔗',
    dataset: 'retail_orders.csv + customers.csv',
    initialCode: `import pandas as pd

# 创建示例数据
orders = pd.DataFrame({
    'order_id': [1, 2, 3, 4, 5],
    'customer_id': [101, 102, 101, 103, 102],
    'product': ['A', 'B', 'C', 'A', 'B'],
    'amount': [100, 200, 150, 100, 200]
})

customers = pd.DataFrame({
    'customer_id': [101, 102, 103, 104],
    'name': ['张三', '李四', '王五', '赵六'],
    'city': ['北京', '上海', '广州', '深圳']
})

print("订单数据:")
print(orders)
print("\\n客户数据:")
print(customers)

# 合并数据
merged = pd.merge(orders, customers, on='customer_id', how='left')

print("\\n合并后的数据:")
print(merged)

# 按客户统计
customer_stats = merged.groupby(['customer_id', 'name', 'city']).agg({
    'amount': ['sum', 'count']
}).round(0)

print("\\n客户统计:")
print(customer_stats)
`,
    badge: { name: '数据整合专家', emoji: '🔗' },
    questions: [
      {
        id: 'dm1',
        question: 'pd.merge() 的作用是什么？',
        options: ['合并两个 DataFrame', '创建新列', '删除行', '排序数据'],
        correctAnswer: 0,
        explanation: 'merge() 用于根据一个或多个键合并两个 DataFrame'
      },
      {
        id: 'dm2',
        question: 'how=\'left\' 表示什么类型的连接？',
        options: ['只保留左边 DataFrame 的行', '只保留右边 DataFrame 的行', '保留两边所有行', '只保留匹配的行'],
        correctAnswer: 0,
        explanation: '左连接保留左边 DataFrame 的所有行，右边匹配的行'
      },
      {
        id: 'dm3',
        question: 'on 参数的作用是什么？',
        options: ['指定合并的列', '指定合并方式', '指定排序方式', '指定输出列'],
        correctAnswer: 0,
        explanation: 'on 参数指定用于合并的列名'
      },
      {
        id: 'dm4',
        question: 'inner join 和 outer join 的区别是什么？',
        options: ['没有区别', 'inner 只保留匹配行，outer 保留所有行', 'inner 更快', 'outer 更准确'],
        correctAnswer: 1,
        explanation: '内连接只保留匹配的行，外连接保留所有行'
      },
      {
        id: 'dm5',
        question: 'concat() 方法的作用是什么？',
        options: ['按行或列拼接 DataFrame', '合并 DataFrame', '过滤数据', '排序数据'],
        correctAnswer: 0,
        explanation: 'concat() 用于按行或列方向拼接多个 DataFrame'
      },
      {
        id: 'dm6',
        question: 'join() 方法默认使用什么进行连接？',
        options: ['指定的列', '索引', '第一列', '最后一列'],
        correctAnswer: 1,
        explanation: 'join() 默认使用索引进行连接'
      },
      {
        id: 'dm7',
        question: '如果两个 DataFrame 有相同的列名怎么办？',
        options: ['会报错', '自动重命名', '使用 suffixes 参数', '无法合并'],
        correctAnswer: 2,
        explanation: '可以使用 suffixes 参数为重复列名添加后缀'
      },
      {
        id: 'dm8',
        question: 'merge() 的 left_on 和 right_on 参数用于什么？',
        options: ['当两边列名不同时指定连接列', '指定排序方式', '指定输出列', '指定过滤条件'],
        correctAnswer: 0,
        explanation: '当两个 DataFrame 的连接列名不同时使用这些参数'
      },
      {
        id: 'dm9',
        question: 'append() 方法的作用是什么？',
        options: ['追加行', '追加列', '删除行', '修改数据'],
        correctAnswer: 0,
        explanation: 'append() 用于向 DataFrame 追加行（已过时，推荐用 concat）'
      },
      {
        id: 'dm10',
        question: '多对多连接会产生什么结果？',
        options: ['错误', '笛卡尔积', '空 DataFrame', '只保留一行'],
        correctAnswer: 1,
        explanation: '多对多连接会产生笛卡尔积，行数是两边匹配行数的乘积'
      }
    ]
  },
  {
    id: 'text-analysis',
    title: '文本分析入门',
    description: '学习基本的文本分析技术，处理和分析文本数据。',
    difficulty: 'advanced',
    duration: 50,
    emoji: '📝',
    dataset: 'reviews.csv',
    initialCode: `import pandas as pd
from collections import Counter
import re

# 示例评论数据
reviews = [
    "这个产品真的很好用，质量很棒！",
    "不太满意，物流太慢了",
    "性价比很高，推荐购买",
    "产品一般，不过服务还可以",
    "非常好！下次还会再来",
    "质量很差，不推荐",
    "还可以，符合预期",
    "太棒了！完全超出期望"
]

df = pd.DataFrame({'review': reviews})

print("评论数据:")
print(df)

# 简单的文本分析
print("\\n词频统计:")
all_text = ' '.join(df['review'])
words = re.findall(r'\\w+', all_text)
word_counts = Counter(words)

print("最常见的词:")
for word, count in word_counts.most_common(10):
    print(f"{word}: {count}次")

# 简单情感分类
positive_words = ['好', '棒', '推荐', '满意', '超出', '喜欢']
negative_words = ['差', '慢', '不好', '失望', '糟']

def simple_sentiment(text):
    pos_count = sum(1 for word in positive_words if word in text)
    neg_count = sum(1 for word in negative_words if word in text)
    if pos_count > neg_count:
        return '正面'
    elif neg_count > pos_count:
        return '负面'
    else:
        return '中性'

df['sentiment'] = df['review'].apply(simple_sentiment)

print("\\n情感分析结果:")
print(df)
print("\\n情感分布:")
print(df['sentiment'].value_counts())
`,
    badge: { name: '文本分析师', emoji: '✍️' },
    questions: [
      {
        id: 'ta1',
        question: '文本分析的主要任务有哪些？',
        options: ['情感分析、文本分类、实体识别', '数据清洗、特征工程', '聚类分析、回归分析', '以上都不是'],
        correctAnswer: 0,
        explanation: '文本分析常见任务包括情感分析、文本分类、命名实体识别等'
      },
      {
        id: 'ta2',
        question: '正则表达式 re.findall() 的作用是什么？',
        options: ['查找所有匹配的模式', '替换文本', '分割文本', '删除文本'],
        correctAnswer: 0,
        explanation: 'findall() 查找字符串中所有匹配正则表达式的部分'
      },
      {
        id: 'ta3',
        question: '词频统计的目的是什么？',
        options: ['了解文本主题', '增加数据量', '删除停用词', '转换大小写'],
        correctAnswer: 0,
        explanation: '词频统计帮助了解文本中最常见的词汇，揭示主题'
      },
      {
        id: 'ta4',
        question: '什么是停用词？',
        options: ['重要的词', '没有实际意义的词', '高频词', '低频词'],
        correctAnswer: 1,
        explanation: '停用词是如"的"、"是"、"在"等没有实际意义的词，通常需要过滤'
      },
      {
        id: 'ta5',
        question: '情感分析的目的是什么？',
        options: ['识别文本的情感倾向', '计算词频', '分词', '翻译文本'],
        correctAnswer: 0,
        explanation: '情感分析识别文本的情感倾向，如正面、负面、中性'
      },
      {
        id: 'ta6',
        question: '中文分词的常用工具是什么？',
        options: ['NLTK', 'spaCy', 'Jieba', 'TextBlob'],
        correctAnswer: 2,
        explanation: 'Jieba 是中文分词的常用工具'
      },
      {
        id: 'ta7',
        question: 'TF-IDF 是什么？',
        options: ['词频-逆文档频率', '文本分类算法', '分词工具', '情感分析方法'],
        correctAnswer: 0,
        explanation: 'TF-IDF 是衡量词重要性的指标，综合考虑词频和文档频率'
      },
      {
        id: 'ta8',
        question: '什么是词袋模型 (Bag of Words)？',
        options: ['只保留名词', '不考虑词序的文本表示', '按词频排序', '文本摘要'],
        correctAnswer: 1,
        explanation: '词袋模型将文本表示为词频向量，不考虑词的顺序'
      },
      {
        id: 'ta9',
        question: 'Counter 类的作用是什么？',
        options: ['计算词频', '分词', '情感分析', '文本清洗'],
        correctAnswer: 0,
        explanation: 'Counter 是 collections 模块中的类，用于计数可哈希对象'
      },
      {
        id: 'ta10',
        question: '文本预处理通常包括哪些步骤？',
        options: ['分词、去停用词、词性标注', '合并、排序、筛选', '删除、复制、粘贴', '以上都不是'],
        correctAnswer: 0,
        explanation: '文本预处理通常包括分词、去停用词、大小写转换、词性标注等'
      }
    ]
  },
  {
    id: 'predictive-modeling',
    title: '预测建模入门',
    description: '学习基本的预测建模技术，用历史数据预测未来。',
    difficulty: 'advanced',
    duration: 60,
    emoji: '🔮',
    dataset: 'sales_history.csv',
    initialCode: `import pandas as pd
import numpy as np

# 创建示例销售数据
np.random.seed(42)
dates = pd.date_range(start='2024-01-01', periods=100, freq='D')
sales = 100 + np.cumsum(np.random.randn(100) * 5) + np.linspace(0, 50, 100)

df = pd.DataFrame({'date': dates, 'sales': sales})
df['day_of_week'] = df['date'].dt.dayofweek
df['month'] = df['date'].dt.month

print("销售数据:")
print(df.head())

# 简单的移动平均预测
print("\\n最近7天销售:")
print(df.tail(7))

# 用移动平均做简单预测
last7_avg = df['sales'].tail(7).mean()
last30_avg = df['sales'].tail(30).mean()

print(f"\\n7天移动平均: {last7_avg:.1f}")
print(f"30天移动平均: {last30_avg:.1f}")

# 简单趋势预测
print("\\n基本统计:")
print(f"总天数: {len(df)}")
print(f"平均日销: {df['sales'].mean():.1f}")
print(f"最低日销: {df['sales'].min():.1f}")
print(f"最高日销: {df['sales'].max():.1f}")
print(f"总体趋势: {'上升' if df['sales'].iloc[-1] > df['sales'].iloc[0] else '下降'}")
`,
    badge: { name: '预测建模师', emoji: '🎯' },
    questions: [
      {
        id: 'pm1',
        question: '预测建模的目的是什么？',
        options: ['总结历史数据', '预测未来值', '分析过去趋势', '描述数据特征'],
        correctAnswer: 1,
        explanation: '预测建模使用历史数据来预测未来的值'
      },
      {
        id: 'pm2',
        question: '移动平均预测的原理是什么？',
        options: ['使用历史平均值预测未来', '使用回归分析', '使用机器学习', '使用专家判断'],
        correctAnswer: 0,
        explanation: '移动平均用最近一段时间的平均值来预测下一个值'
      },
      {
        id: 'pm3',
        question: '什么是时间序列预测？',
        options: ['预测分类变量', '预测连续变量', '基于时间顺序数据的预测', '基于空间数据的预测'],
        correctAnswer: 2,
        explanation: '时间序列预测是基于按时间顺序排列的数据进行预测'
      },
      {
        id: 'pm4',
        question: 'ARIMA 模型适合什么类型的数据？',
        options: ['静态数据', '时间序列数据', '分类数据', '文本数据'],
        correctAnswer: 1,
        explanation: 'ARIMA 是专门为时间序列数据设计的预测模型'
      },
      {
        id: 'pm5',
        question: '机器学习预测的基本步骤是什么？',
        options: ['数据准备 → 特征工程 → 模型训练 → 预测', '预测 → 训练 → 验证 → 部署', '数据收集 → 清洗 → 分析 → 报告', '以上都不是'],
        correctAnswer: 0,
        explanation: '标准流程是数据准备、特征工程、模型训练、评估和预测'
      },
      {
        id: 'pm6',
        question: '什么是训练集和测试集？',
        options: ['训练集用于训练模型，测试集用于评估', '没有区别', '训练集更大', '测试集更重要'],
        correctAnswer: 0,
        explanation: '训练集用于训练模型，测试集用于评估模型性能'
      },
      {
        id: 'pm7',
        question: '均方误差 (MSE) 用于衡量什么？',
        options: ['模型准确率', '预测值与实际值的差距', '数据分布', '特征重要性'],
        correctAnswer: 1,
        explanation: 'MSE 是衡量预测值与实际值之间平均平方误差的指标'
      },
      {
        id: 'pm8',
        question: '什么是过拟合？',
        options: ['模型在训练集上表现好但测试集上差', '模型太简单', '数据太少', '特征太多'],
        correctAnswer: 0,
        explanation: '过拟合指模型在训练数据上表现很好，但在新数据上表现很差'
      },
      {
        id: 'pm9',
        question: '回归分析用于预测什么类型的变量？',
        options: ['分类变量', '连续变量', '二进制变量', '文本变量'],
        correctAnswer: 1,
        explanation: '回归分析用于预测连续数值变量'
      },
      {
        id: 'pm10',
        question: '交叉验证的目的是什么？',
        options: ['增加数据量', '更好地评估模型性能', '加快训练速度', '减少特征数量'],
        correctAnswer: 1,
        explanation: '交叉验证通过多次分割数据来更可靠地评估模型性能'
      }
    ]
  }
];
