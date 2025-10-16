'use client';

import { motion } from 'framer-motion';
import { Target, Rocket, TrendingUp, DollarSign, Users, BarChart3 } from 'lucide-react';

const investmentHighlights = [
  {
    icon: Target,
    title: 'Why Now?',
    description: '유튜브 크리에이터 시장의 구조적 문제 해결',
    points: [
      '수익화까지 평균 18개월 소요',
      '98%의 크리에이터가 수익화 실패',
      '콘텐츠는 있지만 전략이 없음',
    ],
    gradient: 'from-red-500/20 to-red-900/20',
    borderGradient: 'from-red-500 to-red-900',
  },
  {
    icon: Rocket,
    title: 'What We Do?',
    description: '데이터 기반 크리에이터 성장 플랫폼',
    points: [
      'AI 채널 분석 & 전략 수립',
      '맞춤형 콘텐츠 최적화',
      '실시간 성과 추적 대시보드',
    ],
    gradient: 'from-purple-500/20 to-purple-900/20',
    borderGradient: 'from-purple-500 to-purple-900',
  },
  {
    icon: TrendingUp,
    title: 'Why Us?',
    description: '검증된 실행력과 빠른 성장',
    points: [
      '3개월 만에 파일럿 성공',
      '평균 조회수 300% 증가',
      'First Mover Advantage',
    ],
    gradient: 'from-blue-500/20 to-blue-900/20',
    borderGradient: 'from-blue-500 to-blue-900',
  },
];

const investmentTerms = [
  {
    icon: DollarSign,
    label: '목표 투자 금액',
    value: '₩500M ~ ₩1B',
    description: 'Seed Round',
  },
  {
    icon: Users,
    label: '예상 밸류에이션',
    value: '₩5B ~ ₩7B',
    description: 'Pre-money',
  },
  {
    icon: BarChart3,
    label: '3년 후 목표',
    value: '₩100B+ 가치',
    description: 'Series A 준비',
  },
];

export default function InvestmentSection() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <span className="text-blue-400 text-sm font-semibold">💎 INVESTMENT OPPORTUNITY</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            지금이{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              기회입니다
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            크리에이터 이코노미의 구조적 문제를 해결하는 플랫폼.<br />
            검증된 모델로 빠르게 성장하고 있습니다.
          </p>
        </motion.div>

        {/* Investment Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {investmentHighlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className={`
                relative h-full p-8 rounded-2xl
                bg-gradient-to-br ${item.gradient}
                backdrop-blur-xl
                border border-white/10
                hover:border-white/20
                transition-all duration-500
              `}>
                {/* Icon */}
                <div className={`
                  inline-flex p-3 rounded-xl mb-6
                  bg-gradient-to-r ${item.borderGradient}
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6">
                  {item.description}
                </p>

                {/* Points */}
                <div className="space-y-3">
                  {item.points.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 flex-shrink-0" />
                      <span className="text-gray-300 text-sm leading-relaxed">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Border Gradient */}
                <div className={`
                  absolute inset-0 rounded-2xl
                  bg-gradient-to-r ${item.borderGradient}
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500
                  blur-xl -z-10
                `} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Investment Terms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl border border-white/10">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-white mb-4">
                투자 조건
              </h3>
              <p className="text-gray-400">
                초기 투자자를 위한 우대 조건을 제공합니다
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {investmentTerms.map((term, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="inline-flex p-4 rounded-2xl bg-white/5 mb-4">
                    <term.icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <div className="text-sm text-gray-400 mb-2">
                    {term.label}
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">
                    {term.value}
                  </div>
                  <div className="text-sm text-gray-500">
                    {term.description}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300"
              >
                투자 제안서 받기 →
              </motion.button>
              <p className="mt-4 text-sm text-gray-500">
                * 자세한 재무 계획 및 시장 분석은 NDA 체결 후 제공됩니다
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
