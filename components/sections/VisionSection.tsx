'use client';

import { motion } from 'framer-motion';
import { Globe2, Sparkles, Rocket, Users2, TrendingUp, Zap } from 'lucide-react';

const visionMilestones = [
  {
    year: '2025',
    title: 'Foundation',
    description: 'the nines 플랫폼 정식 런칭',
    goals: [
      '한국 크리에이터 1,000명 온보딩',
      '월 100만 조회수 달성',
      '수익화 성공률 50%',
    ],
    icon: Rocket,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    year: '2026',
    title: 'Scale',
    description: '아시아 시장 진출',
    goals: [
      '일본·대만 시장 진출',
      '크리에이터 5,000명 확보',
      'ARR $5M 달성',
    ],
    icon: TrendingUp,
    color: 'from-purple-500 to-pink-500',
  },
  {
    year: '2027',
    title: 'Global',
    description: '글로벌 플랫폼으로 도약',
    goals: [
      '미국·유럽 시장 진출',
      '크리에이터 50,000명',
      'Series A 유치 ($10M+)',
    ],
    icon: Globe2,
    color: 'from-orange-500 to-red-500',
  },
];

const visionPillars = [
  {
    icon: Users2,
    title: 'Creator-First',
    description: '크리에이터가 중심이 되는 플랫폼',
    details: [
      '공정한 수익 분배',
      '투명한 성과 추적',
      '지속적인 교육 지원',
    ],
  },
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description: '최첨단 AI 기술로 성장 가속화',
    details: [
      '자동 콘텐츠 분석',
      '맞춤형 전략 제안',
      '실시간 트렌드 예측',
    ],
  },
  {
    icon: Zap,
    title: 'Data-Driven',
    description: '데이터 기반 의사결정',
    details: [
      '정확한 성과 측정',
      '예측 가능한 성장',
      '지속 가능한 모델',
    ],
  },
];

export default function VisionSection() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <span className="text-purple-400 text-sm font-semibold">🚀 OUR VISION</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            크리에이터의{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
              미래를 만듭니다
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            단순한 마케팅 에이전시를 넘어,<br />
            크리에이터 경제의 핵심 인프라가 되겠습니다.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visionMilestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector Line */}
                {index < visionMilestones.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
                )}

                <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 group">
                  {/* Year Badge */}
                  <div className={`
                    inline-flex items-center px-4 py-2 rounded-full mb-6
                    bg-gradient-to-r ${milestone.color}
                    text-white font-bold text-sm
                    group-hover:scale-110 transition-transform duration-300
                  `}>
                    <milestone.icon className="w-4 h-4 mr-2" />
                    {milestone.year}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6">
                    {milestone.description}
                  </p>

                  {/* Goals */}
                  <div className="space-y-3">
                    {milestone.goals.map((goal, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className={`
                          w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0
                          bg-gradient-to-r ${milestone.color}
                        `} />
                        <span className="text-gray-300 text-sm">
                          {goal}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Glow Effect */}
                  <div className={`
                    absolute inset-0 rounded-2xl
                    bg-gradient-to-r ${milestone.color}
                    opacity-0 group-hover:opacity-20
                    transition-opacity duration-500
                    blur-xl -z-10
                  `} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Vision Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-white mb-4">
              우리의 핵심 가치
            </h3>
            <p className="text-gray-400">
              지속 가능한 성장을 위한 3가지 원칙
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visionPillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 mb-6">
                  <pillar.icon className="w-6 h-6 text-white" />
                </div>

                <h4 className="text-xl font-bold text-white mb-3">
                  {pillar.title}
                </h4>
                <p className="text-gray-400 text-sm mb-6">
                  {pillar.description}
                </p>

                <div className="space-y-2">
                  {pillar.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-blue-400" />
                      <span className="text-gray-300 text-sm">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Big Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-32"
        >
          <div className="relative p-12 md:p-20 rounded-3xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/10 text-center overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl" />
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-xl" />
            </div>

            <div className="relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-6xl mb-6"
              >
                🌏
              </motion.div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                10억 크리에이터의<br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                  성공 파트너
                </span>
              </h3>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                the nines는 모든 크리에이터가<br />
                자신의 재능을 수익화할 수 있는 세상을 만듭니다.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
