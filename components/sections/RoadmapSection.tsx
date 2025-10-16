'use client';

import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Globe2 } from 'lucide-react';

const roadmap = [
  {
    phase: 'Phase 1',
    title: '검증',
    period: '2025 Q1-Q2',
    icon: Rocket,
    goals: [
      '레드버스/올리브 IP 확립',
      '구독자 100만 돌파',
      '연 8억 매출 검증',
    ],
    milestone: '시장 적합성 검증 완료',
    gradient: 'from-blue-500 to-blue-700',
  },
  {
    phase: 'Phase 2',
    title: '확장',
    period: '2025 Q3-Q4',
    icon: TrendingUp,
    goals: [
      '신규 IP 2개 추가',
      '크리에이터 10명 확보',
      '연 30억 매출 달성',
    ],
    milestone: '다각화 수익 구조 완성',
    gradient: 'from-purple-500 to-purple-700',
  },
  {
    phase: 'Phase 3',
    title: '글로벌',
    period: '2026+',
    icon: Globe2,
    goals: [
      '해외 시장 진출 (동남아/미국)',
      'IP 라이선싱 본격화',
      '연 100억+ 매출 목표',
    ],
    milestone: '글로벌 K-콘텐츠 IP 기업',
    gradient: 'from-green-500 to-green-700',
  },
];

export default function RoadmapSection() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-gray-900 to-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            3단계{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              성장 로드맵
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            명확한 마일스톤과 검증된 실행력으로<br />
            <span className="text-white font-semibold">지속 가능한 성장</span>을 만들어갑니다.
          </p>
        </motion.div>

        {/* Roadmap Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roadmap.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Connection Line (not on last item) */}
              {index < roadmap.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-white/20 to-transparent z-0" />
              )}

              {/* Card */}
              <div className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500">
                {/* Phase Badge */}
                <div className={`
                  inline-block px-3 py-1 rounded-full mb-4 text-xs font-semibold
                  bg-gradient-to-r ${phase.gradient} text-white
                `}>
                  {phase.phase}
                </div>

                {/* Icon */}
                <div className={`
                  inline-flex p-4 rounded-2xl mb-6
                  bg-gradient-to-r ${phase.gradient}
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  <phase.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title & Period */}
                <h3 className="text-3xl font-bold text-white mb-2">
                  {phase.title}
                </h3>
                <p className="text-gray-400 text-sm mb-8">
                  {phase.period}
                </p>

                {/* Goals */}
                <div className="space-y-3 mb-8">
                  {phase.goals.map((goal, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <div className={`
                        w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0
                        bg-gradient-to-r ${phase.gradient}
                      `} />
                      {goal}
                    </div>
                  ))}
                </div>

                {/* Milestone */}
                <div className="pt-6 border-t border-white/10">
                  <p className="text-xs text-gray-500 mb-1">Milestone</p>
                  <p className="text-sm font-semibold text-white">
                    {phase.milestone}
                  </p>
                </div>

                {/* Hover Glow */}
                <div className={`
                  absolute inset-0 rounded-2xl
                  bg-gradient-to-r ${phase.gradient}
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500
                  blur-xl -z-10
                `} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 text-sm">
            * 모든 목표는 현재 매출 및 시장 데이터 기반으로 설정되었습니다
          </p>
        </motion.div>
      </div>
    </section>
  );
}
