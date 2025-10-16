'use client';

import { motion } from 'framer-motion';
import { Users, Eye, DollarSign, ShoppingCart } from 'lucide-react';

const validationMetrics = [
  {
    icon: Users,
    label: '총 구독자',
    value: '50만+',
    description: '레드버스 & 올리브 합산',
    gradient: 'from-red-500 to-red-700',
  },
  {
    icon: Eye,
    label: '누적 조회수',
    value: '1억+',
    description: '2024년 기준',
    gradient: 'from-purple-500 to-purple-700',
  },
  {
    icon: DollarSign,
    label: '연 매출',
    value: '8억원',
    description: '2024년 검증 완료',
    gradient: 'from-blue-500 to-blue-700',
  },
  {
    icon: ShoppingCart,
    label: '굿즈 판매',
    value: '월 500만+',
    description: '온라인 스토어',
    gradient: 'from-green-500 to-green-700',
  },
];

const testimonials = [
  {
    quote: "레드버스는 우리 아이가 가장 좋아하는 캐릭터예요!",
    author: "김OO",
    role: "학부모",
  },
  {
    quote: "올리브 인형을 보고 바로 구매했어요. 퀄리티가 정말 좋아요.",
    author: "이OO",
    role: "구독자",
  },
  {
    quote: "한국 콘텐츠 중에서 가장 완성도 높은 IP라고 생각합니다.",
    author: "박OO",
    role: "콘텐츠 크리에이터",
  },
];

export default function ValidationSection() {
  return (
    <section className="relative py-32 bg-black">
      {/* Background Grid */}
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
            이미{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              검증된 성과
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            레드버스와 올리브 IP로<br />
            <span className="text-white font-semibold">시장 적합성과 수익성</span>을 이미 입증했습니다.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {validationMetrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-300 text-center">
                {/* Icon */}
                <div className={`
                  inline-flex p-4 rounded-2xl mb-6
                  bg-gradient-to-r ${metric.gradient}
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  <metric.icon className="w-6 h-6 text-white" />
                </div>

                {/* Value */}
                <div className={`
                  text-4xl font-bold mb-2
                  bg-gradient-to-r ${metric.gradient} bg-clip-text text-transparent
                `}>
                  {metric.value}
                </div>

                {/* Label & Description */}
                <p className="text-sm text-white font-semibold mb-1">
                  {metric.label}
                </p>
                <p className="text-xs text-gray-400">
                  {metric.description}
                </p>

                {/* Hover Glow */}
                <div className={`
                  absolute inset-0 rounded-2xl
                  bg-gradient-to-r ${metric.gradient}
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500
                  blur-xl -z-10
                `} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            구독자 후기
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10"
              >
                <p className="text-gray-300 text-sm mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
