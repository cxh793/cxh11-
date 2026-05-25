
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Trophy, Code2, Database, Zap } from 'lucide-react';
import { projects } from '../data/projects';
import { useAppStore } from '../store';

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

export default function Home() {
  const { progress } = useAppStore();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-orange-500/10" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-8">
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-slate-300">实战课程 · 无需安装</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-orange-400 bg-clip-text text-transparent">
                DataLab Pro
              </span>
              <br />
              <span className="text-slate-200">数据分析实战训练营</span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              12个精选实战项目，从入门到进阶，完全在浏览器中模拟运行代码 · 
              让你从零开始掌握数据分析核心技能
            </p>

            <div className="flex flex-wrap justify-center gap-8 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                  <Database className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">真实数据集</div>
                  <div className="text-sm text-slate-400">贴近业务场景</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-400" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">模拟运行</div>
                  <div className="text-sm text-slate-400">直观学习体验</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-green-400" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">徽章认证</div>
                  <div className="text-sm text-slate-400">记录学习成就</div>
                </div>
              </div>
            </div>

            {/* Progress Stats */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 max-w-lg mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400 mb-1">学习进度</div>
                  <div className="text-3xl font-bold text-cyan-400">
                    {progress.completedProjects.length}
                    <span className="text-slate-500 text-lg">/{projects.length}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-400 mb-1">获得徽章</div>
                  <div className="text-3xl font-bold text-orange-400">
                    {progress.badges.length}
                    <span className="text-slate-500 text-lg">/{projects.length}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-orange-500 transition-all duration-500"
                  style={{ width: `${(progress.completedProjects.length / projects.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">精选项目</h2>
            <p className="text-slate-400">选择一个项目开始你的学习之旅</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-400">共 {projects.length} 个项目</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const isCompleted = progress.completedProjects.includes(project.id);
            const hasBadge = progress.badges.includes(project.id);
            
            return (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                {isCompleted && (
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl leading-none">{project.emoji}</div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyColors[project.difficulty]}`}>
                      {difficultyLabels[project.difficulty]}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Database className="w-4 h-4" />
                    <span className="truncate max-w-[150px]">{project.dataset}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    <span>{project.duration}分钟</span>
                  </div>
                </div>

                {hasBadge && (
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <span className="text-2xl">{project.badge.emoji}</span>
                    <span className="text-orange-400 font-medium">{project.badge.name}</span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl font-bold mb-4">开始你的数据分析之旅</h2>
          <p className="text-slate-400 text-lg mb-8">
            无需任何安装，点击上方项目卡片即可开始练习
          </p>
          <div className="flex items-center justify-center gap-8 text-slate-500">
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5" />
              <span>Python & Pandas</span>
            </div>
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              <span>真实业务数据</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              <span>成就系统</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
