'use client';

import { motion } from 'framer-motion';
import { X, Check, ArrowRight } from 'lucide-react';

const comparison = [
  {
    category: '비즈니스 모델',
    mcn: '광고 수수료 단일 수익',
    theNines: '스튜디오 + 에이전시 하이브리드',
    mcnIcon: X,
    theNinesIcon: Check,
  },
  {
    category: 'IP 소유권',
    mcn: '크리에이터 개인 소유',
    theNines: '자체 IP 보유 (레드버스/올리브)',
    mcnIcon: X,
    theNinesIcon: Check,
  },
  {
    category: '수익 구조',
    mcn: '광고 수수료 (20-30%)',
    theNines: '광고 + 굿즈 + 라이선싱 + 콘텐츠 판매',
    mcnIcon: X,
    theNinesIcon: Check,
  },
  {
    category: '지속 가능성',
    mcn: '크리에이터 이탈 시 손실',
    theNines: 'IP 기반 장기 수익 창출',
    mcnIcon: X,
    theNinesIcon: Check,
  },
  {
    category: '확장성',
    mcn: '인력 의존적 (선형 성장)',
    theNines: 'IP 라이선싱 (지수적 성장)',
    mcnIcon: X,
    theNinesIcon: Check,
  },
];

export default function SolutionSection() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            MCN의 한계를 넘어,{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              지속 가능한 모델
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            단순 중개가 아닌, <span className="text-white font-semibold">스튜디오 & 에이전시 하이브리드</span> 모델로<br />
            IP 기반의 장기적 가치를 창출합니다.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* MCN Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center lg:text-right"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
              <span className="text-red-400 font-semibold text-sm">기존 MCN 모델</span>
            </div>
            <div className="space-y-6">
              {comparison.map((item, idx) => (
                <div key={idx} className="flex items-center justify-end gap-3">
                  <span className="text-gray-400 text-sm">{item.mcn}</span>
                  <item.mcnIcon className="w-5 h-5 text-red-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center Divider with Categories */}
          <div className="flex flex-col items-center gap-6">
            {comparison.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="relative flex items-center justify-center"
              >
                <div className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-white/10">
                  <span className="text-white font-semibold text-sm whitespace-nowrap">
                    {item.category}
                  </span>
                </div>
                {idx < comparison.length - 1 && (
                  <ArrowRight className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-4 h-4 text-gray-600" />
                )}
              </motion.div>
            ))}
          </div>

          {/* the nines Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-500/20 mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent font-semibold text-sm">
                the nines 모델
              </span>
            </div>
            <div className="space-y-6">
              {comparison.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <item.theNinesIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white text-sm font-medium">{item.theNines}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-white/10">
            <p className="text-lg text-gray-300">
              <span className="text-white font-bold">레드버스</span>와 <span className="text-white font-bold">올리브</span> IP로<br />
              이미 <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent font-bold">연 8억 매출</span> 검증 완료
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
