'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Zap, Globe2 } from 'lucide-react';

const marketData = [
  {
    icon: Globe2,
    title: 'YouTube 생태계',
    subtitle: '전 세계를 연결하는 플랫폼',
    stats: [
      { label: '월간 활성 사용자', value: '28.5억 명', highlight: true },
      { label: '한국 사용자', value: '4,768만 명' },
      { label: '일평균 시청 시간', value: '140분' },
    ],
    gradient: 'from-red-500/20 to-red-900/20',
    borderGradient: 'from-red-500 to-red-900',
  },
  {
    icon: Zap,
    title: '숏폼 혁명',
    subtitle: '새로운 콘텐츠 소비의 시대',
    stats: [
      { label: 'Shorts 시청자', value: '20억+ 명', highlight: true },
      { label: '채널 증가율 (YoY)', value: '+50%' },
      { label: '평균 조회수', value: '1.5억/day' },
    ],
    gradient: 'from-purple-500/20 to-purple-900/20',
    borderGradient: 'from-purple-500 to-purple-900',
  },
  {
    icon: TrendingUp,
    title: 'K-콘텐츠 파워',
    subtitle: '글로벌 시장을 사로잡다',
    stats: [
      { label: '콘텐츠 수출액', value: '$15.18B', highlight: true },
      { label: '고용 창출', value: '17.5만 명' },
      { label: 'BTS 경제 효과', value: '5.6조원/년' },
    ],
    gradient: 'from-blue-500/20 to-blue-900/20',
    borderGradient: 'from-blue-500 to-blue-900',
  },
];

export default function MarketSection() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black" />
      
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
            거대한 기회,{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              증명된 시장
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            유튜브와 K-콘텐츠는 이미 세계를 정복했습니다.<br />
            우리는 이 거대한 흐름에 올라탑니다.
          </p>
        </motion.div>

        {/* Market Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {marketData.map((item, index) => (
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
                <p className="text-gray-400 text-sm mb-8">
                  {item.subtitle}
                </p>

                {/* Stats */}
                <div className="space-y-4">
                  {item.stats.map((stat, idx) => (
                    <div key={idx}>
                      <div className="flex items-baseline justify-between">
                        <span className="text-sm text-gray-400">{stat.label}</span>
                        <span className={`
                          text-lg font-bold
                          ${stat.highlight 
                            ? 'bg-gradient-to-r ' + item.borderGradient + ' bg-clip-text text-transparent' 
                            : 'text-white'
                          }
                        `}>
                          {stat.value}
                        </span>
                      </div>
                      {idx < item.stats.length - 1 && (
                        <div className="h-px bg-white/5 mt-3" />
                      )}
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

        {/* Bottom Insight */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            <span className="text-white font-semibold">$100B+</span> 규모로 성장 중인 크리에이터 이코노미.<br />
            <span className="text-white font-semibold">the nines</span>는 이 시장에서 지속 가능한 모델을 구축합니다.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
