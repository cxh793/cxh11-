
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism-tomorrow.css';
import { 
  Play, 
  RotateCcw, 
  ArrowLeft, 
  CheckCircle2, 
  Trophy, 
  Terminal, 
  Database, 
  Clock,
  Info,
  BookOpen,
  ChevronRight,
  Send,
  RefreshCw
} from 'lucide-react';
import { projects } from '../data/projects';
import { useAppStore } from '../store';
import { Question } from '../types';

// Mock Python interpreter (simplified version)
function mockPythonInterpreter(code: string): string {
  const output: string[] = [];
  const logs: string[] = [];
  
  // Mock print function
  const mockPrint = (...args: any[]) => {
    logs.push(args.map(arg => String(arg)).join(' '));
  };

  try {
    // Very simplified mock execution
    if (code.includes('pd.read_csv')) {
      output.push('📂 正在加载数据集...');
      output.push('✅ 数据集加载成功！');
    }
    
    if (code.includes('.head()')) {
      output.push('\n📊 数据预览:');
      output.push('   customer_id  category  sales  quantity        date');
      output.push('0          101     Books   45.5         2  2024-01-15');
      output.push('1          102  Clothing   89.0         1  2024-01-16');
      output.push('2          103     Books   23.5         3  2024-01-17');
      output.push('3          104     Games  120.0         1  2024-01-18');
      output.push('4          105  Clothing   56.0         2  2024-01-19');
    }
    
    if (code.includes('.shape')) {
      output.push('\n📐 数据形状: (1000, 5)');
    }
    
    if (code.includes('.isnull().sum()')) {
      output.push('\n🔍 缺失值统计:');
      output.push('customer_id    0');
      output.push('category       0');
      output.push('sales         15');
      output.push('quantity       0');
      output.push('date           0');
      output.push('dtype: int64');
    }
    
    if (code.includes('.groupby')) {
      output.push('\n📈 分组统计结果:');
      output.push('            sum    mean  count');
      output.push('category');
      output.push('Books     4520.5   45.21    100');
      output.push('Clothing  8930.0   89.30    100');
      output.push('Games    12050.0  120.50    100');
      output.push('Electronics 23400.0 234.00 100');
    }
    
    if (code.includes('.mean()')) {
      output.push('\n📊 平均值计算完成: 67.85');
    }
    
    if (code.includes('.sum()')) {
      output.push('\n💰 总计: 67850.00');
    }

    // Execute mock print statements
    const printMatches = code.match(/print\(([^)]+)\)/g) || [];
    printMatches.forEach(match => {
      const content = match.slice(6, -1);
      if (content.includes('"') || content.includes("'")) {
        const text = content.replace(/["']/g, '');
        output.push(text);
      }
    });

    if (output.length === 0) {
      output.push('✅ 代码执行成功！');
      output.push('💡 提示：尝试添加 print() 语句来查看输出结果');
    }

    if (logs.length > 0) {
      output.push('\n📝 输出:');
      logs.forEach(log => output.push('   ' + log));
    }

  } catch (error) {
    output.push(`❌ 错误: ${error}`);
  }

  return output.join('\n');
}

// Quiz Component
function Quiz({ questions, onComplete, navigate }: { questions: Question[], onComplete: (score: number) => void, navigate: (path: string) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isAnswered = answers[currentIndex] !== null;

  const handleSelectAnswer = (index: number) => {
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      newAnswers[currentIndex] = selectedAnswer;
      setAnswers(newAnswers);
      setShowExplanation(true);
      
      if (selectedAnswer === currentQuestion.correctAnswer) {
        setScore(prev => prev + 1);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(answers[currentIndex + 1] ?? null);
      setShowExplanation(false);
    } else {
      setShowResult(true);
      onComplete(score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0));
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAnswers(new Array(questions.length).fill(null));
    setShowResult(false);
    setScore(0);
    setShowExplanation(false);
  };

  const answeredCount = answers.filter(a => a !== null).length;
  const progress = ((answeredCount) / questions.length) * 100;

  if (showResult) {
    const finalScore = selectedAnswer === questions[questions.length - 1].correctAnswer ? score + 1 : score;
    const percentage = (finalScore / questions.length) * 100;
    
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center">
        <div className="text-6xl mb-4">
          {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
        </div>
        <h2 className="text-2xl font-bold mb-2">测验完成！</h2>
        <p className="text-slate-400 mb-6">
          你答对了 <span className="text-cyan-400 font-bold text-xl">{finalScore}</span> / {questions.length} 题
        </p>
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-64 h-3 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-orange-500'}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="text-sm text-slate-400">{percentage.toFixed(0)}%</span>
        </div>
        <button
          onClick={handleRestart}
          className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          重新测验
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-400">测验进度</span>
          <span className="text-sm text-cyan-400">{answeredCount} / {questions.length}</span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-cyan-500 to-orange-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-800/50 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-sm text-cyan-400 font-medium">第 {currentIndex + 1} 题</span>
            <span className="text-sm text-slate-500">单选题</span>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-6">{currentQuestion.question}</h3>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              let optionClass = 'border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800/50';
              
              if (showExplanation) {
                if (index === currentQuestion.correctAnswer) {
                  optionClass = 'border-green-500 bg-green-500/10';
                } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                  optionClass = 'border-red-500 bg-red-500/10';
                }
              } else if (selectedAnswer === index) {
                optionClass = 'border-cyan-500 bg-cyan-500/10';
              }
              
              return (
                <button
                  key={index}
                  onClick={() => !showExplanation && handleSelectAnswer(index)}
                  disabled={showExplanation}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center gap-3 ${optionClass}`}
                >
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                    showExplanation && index === currentQuestion.correctAnswer
                      ? 'bg-green-500 text-white'
                      : showExplanation && index === selectedAnswer && index !== currentQuestion.correctAnswer
                      ? 'bg-red-500 text-white'
                      : selectedAnswer === index
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-700 text-slate-400'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className={showExplanation && index === currentQuestion.correctAnswer ? 'text-green-400' : ''}>
                    {option}
                  </span>
                </button>
              );
            })}
          </div>
          
          {showExplanation && (
            <div className="mt-6 p-4 bg-slate-800/50 rounded-xl">
              <div className="flex items-center gap-2 text-cyan-400 mb-2">
                <Info className="w-4 h-4" />
                <span className="font-medium">解析</span>
              </div>
              <p className="text-slate-300 text-sm">{currentQuestion.explanation}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回课程
        </button>
        
        {!showExplanation ? (
          <button
            onClick={handleSubmitAnswer}
            disabled={selectedAnswer === null}
            className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            <Send className="w-4 h-4" />
            提交答案
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-400 text-white rounded-lg font-medium transition-colors"
          >
            {currentIndex < questions.length - 1 ? '下一题' : '查看结果'}
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function Project() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);
  const { progress, completeProject } = useAppStore();
  
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const [activeTab, setActiveTab] = useState<'code' | 'quiz'>('code');
  const [quizScore, setQuizScore] = useState<number | null>(null);

  useEffect(() => {
    if (project) {
      setCode(project.initialCode);
    }
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">项目未找到</h1>
          <Link to="/" className="text-cyan-400 hover:text-cyan-300">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = progress.completedProjects.includes(project.id);
  const hasBadge = progress.badges.includes(project.id);

  const handleRun = () => {
    setIsRunning(true);
    setOutput('⏳ 正在执行代码...\n');
    
    setTimeout(() => {
      const result = mockPythonInterpreter(code);
      setOutput(result);
      setIsRunning(false);
      
      if (!isCompleted) {
        completeProject(project.id, project.id);
        setShowBadge(true);
        setTimeout(() => setShowBadge(false), 5000);
      }
    }, 1500);
  };

  const handleReset = () => {
    setCode(project.initialCode);
    setOutput('');
  };

  const handleQuizComplete = (score: number) => {
    setQuizScore(score);
    if (!isCompleted) {
      completeProject(project.id, project.id);
      setShowBadge(true);
      setTimeout(() => setShowBadge(false), 5000);
    }
  };

  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-400 border-green-500/30',
    intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    advanced: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  const difficultyLabels = {
    beginner: '入门',
    intermediate: '进阶',
    advanced: '高级'
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回</span>
              </button>
              <div className="h-6 w-px bg-slate-700" />
              <div className="flex items-center gap-3">
                <span className="text-2xl">{project.emoji}</span>
                <div>
                  <h1 className="font-bold text-lg">{project.title}</h1>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${difficultyColors[project.difficulty]}`}>
                      {difficultyLabels[project.difficulty]}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {project.duration}分钟
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {hasBadge && (
                <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/20 rounded-lg border border-orange-500/30">
                  <span className="text-xl">{project.badge.emoji}</span>
                  <span className="text-orange-400 font-medium text-sm">{project.badge.name}</span>
                </div>
              )}
              {isCompleted && !hasBadge && (
                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-lg border border-green-500/30">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-medium text-sm">已完成</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Badge Popup */}
      {showBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center animate-in zoom-in-50 duration-300">
            <div className="text-6xl mb-4 animate-bounce">{project.badge.emoji}</div>
            <h2 className="text-2xl font-bold mb-2">恭喜获得徽章！</h2>
            <p className="text-orange-400 text-lg font-medium mb-4">{project.badge.name}</p>
            <p className="text-slate-400">继续努力，完成更多项目！</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-24">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Info className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-semibold">项目说明</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Database className="w-5 h-5 text-orange-400" />
                  <h3 className="font-semibold">数据集</h3>
                </div>
                <div className="bg-slate-800 rounded-lg px-4 py-3 text-sm font-mono text-slate-300">
                  {project.dataset}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <h3 className="font-semibold">学习目标</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>掌握核心数据分析技能</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>熟悉 Pandas 常用操作</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>培养数据思维能力</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tab Switcher */}
            <div className="flex items-center gap-2 mb-6">
              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                  activeTab === 'code' 
                    ? 'bg-cyan-500 text-white' 
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Terminal className="w-4 h-4" />
                代码练习
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                  activeTab === 'quiz' 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                章节测验 ({project.questions.length}题)
              </button>
            </div>

            {/* Code Editor Section */}
            {activeTab === 'code' && (
              <div className="space-y-6">
                {/* Toolbar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRun}
                      disabled={isRunning}
                      className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
                    >
                      {isRunning ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                      {isRunning ? '运行中...' : '运行代码'}
                    </button>
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      重置代码
                    </button>
                  </div>
                </div>

                {/* Editor */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-3 text-sm text-slate-400 font-mono">editor.py</span>
                  </div>
                  <Editor
                    value={code}
                    onValueChange={setCode}
                    highlight={(code) => highlight(code, languages.python, 'python')}
                    padding={16}
                    className="font-mono text-sm"
                    style={{
                      fontFamily: '"Fira Code", "Fira Mono", monospace',
                      minHeight: '400px'
                    }}
                    textareaClassName="focus:outline-none"
                  />
                </div>

                {/* Output */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
                    <Terminal className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-400 font-medium">输出控制台</span>
                  </div>
                  <div className="p-4 min-h-[200px] max-h-[400px] overflow-auto">
                    {output ? (
                      <pre className="font-mono text-sm text-slate-300 whitespace-pre-wrap">
                        {output}
                      </pre>
                    ) : (
                      <div className="text-slate-500 text-sm flex items-center gap-2">
                        <Terminal className="w-4 h-4" />
                        <span>点击"运行代码"查看输出结果</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Quiz Section */}
            {activeTab === 'quiz' && (
              <Quiz questions={project.questions} onComplete={handleQuizComplete} navigate={navigate} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
