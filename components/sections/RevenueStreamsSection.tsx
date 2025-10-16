'use client';

import { motion } from 'framer-motion';
import { Play, ShoppingBag, FileText, Video } from 'lucide-react';

const revenueStreams = [
  {
    icon: Play,
    title: '광고 수익',
    description: 'YouTube 광고 수익 공유',
    percentage: '30-40%',
    examples: [
      '동영상 광고 (Pre-roll, Mid-roll)',
      'YouTube Premium 수익',
      '슈퍼챗 & 멤버십',
    ],
    gradient: 'from-red-500 to-red-700',
    bgGradient: 'from-red-500/10 to-red-900/10',
  },
  {
    icon: ShoppingBag,
    title: '굿즈 판매',
    description: '캐릭터 기반 상품 판매',
    percentage: '20-30%',
    examples: [
      '인형, 의류, 문구류',
      '온라인 스토어 (Shopify)',
      '크라우드 펀딩',
    ],
    gradient: 'from-purple-500 to-purple-700',
    bgGradient: 'from-purple-500/10 to-purple-900/10',
  },
  {
    icon: FileText,
    title: 'IP 라이선싱',
    description: '콘텐츠 라이선스 판매',
    percentage: '20-30%',
    examples: [
      'TV/OTT 콘텐츠 판매',
      '게임/앱 IP 라이선싱',
      '해외 시장 진출',
    ],
    gradient: 'from-blue-500 to-blue-700',
    bgGradient: 'from-blue-500/10 to-blue-900/10',
  },
  {
    icon: Video,
    title: '콘텐츠 제작',
    description: 'B2B 맞춤 콘텐츠',
    percentage: '10-20%',
    examples: [
      '브랜드 협업 콘텐츠',
      '교육/기업 영상',
      'PPL/브랜디드 콘텐츠',
    ],
    gradient: 'from-green-500 to-green-700',
    bgGradient: 'from-green-500/10 to-green-900/10',
  },
];

export default function RevenueStreamsSection() {
  return (
    <section className="relative py-32 bg-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:64px_64px]" />
      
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
            다각화된{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              수익 구조
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            광고 수익에만 의존하지 않습니다.<br />
            4가지 수익원으로 <span className="text-white font-semibold">안정적이고 지속 가능한</span> 성장을 만듭니다.
          </p>
        </motion.div>

        {/* Revenue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {revenueStreams.map((stream, index) => (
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
                bg-gradient-to-br ${stream.bgGradient}
                backdrop-blur-xl
                border border-white/10
                hover:border-white/20
                transition-all duration-500
              `}>
                {/* Icon & Percentage */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`
                    inline-flex p-3 rounded-xl
                    bg-gradient-to-r ${stream.gradient}
                    group-hover:scale-110 transition-transform duration-300
                  `}>
                    <stream.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className={`
                      text-3xl font-bold
                      bg-gradient-to-r ${stream.gradient} bg-clip-text text-transparent
                    `}>
                      {stream.percentage}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">예상 비중</div>
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {stream.title}
                </h3>
                <p className="text-gray-400 text-sm mb-8">
                  {stream.description}
                </p>

                {/* Examples */}
                <div className="space-y-3">
                  {stream.examples.map((example, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <div className={`
                        w-1.5 h-1.5 rounded-full
                        bg-gradient-to-r ${stream.gradient}
                      `} />
                      {example}
                    </div>
                  ))}
                </div>

                {/* Hover Glow Effect */}
                <div className={`
                  absolute inset-0 rounded-2xl
                  bg-gradient-to-r ${stream.gradient}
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
          <div className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-white/10">
            <p className="text-lg text-gray-300">
              <span className="text-white font-bold">단일 수익원 의존도 &lt; 40%</span><br />
              <span className="text-gray-400 text-sm">리스크 분산으로 안정적 성장 가능</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
