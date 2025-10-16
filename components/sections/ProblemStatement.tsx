// src/components/sections/ProblemStatement.tsx
'use client';

import { motion } from 'framer-motion';
import { TrendingDown, AlertTriangle, Users } from 'lucide-react';

export default function ProblemStatement() {
  const problems = [
    {
      number: '1',
      title: '높은 크리에이터 영입 비용',
      description: '인기 크리에이터 유치 경쟁',
      icon: Users,
    },
    {
      number: '2',
      title: '낮은 수익 배분율',
      description: '수익의 대부분은 크리에이터에게',
      icon: TrendingDown,
    },
    {
      number: '3',
      title: '불안정한 수익 구조',
      description: '외형 성장 ≠ 수익성',
      icon: AlertTriangle,
    },
  ];

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" 
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(156 163 175) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-medium mb-6">
            Market Challenge
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            MCN 모델의 실패
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            시장 리더들도 해결하지 못한 구조적 문제
          </p>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Sandbox Network Case */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-gradient-to-br from-red-50 to-white rounded-3xl border-2 border-red-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Sandbox Network</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">매출</span>
                <span className="text-2xl font-bold text-gray-900">630억 원</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-600">영업이익</span>
                <span className="text-2xl font-bold text-red-600">-38.9억 원</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600">영업이익률</span>
                <span className="text-3xl font-bold text-red-600">-6.2%</span>
              </div>
            </div>
          </motion.div>

          {/* CJ DIA TV Case */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-3xl border-2 border-gray-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-gray-700" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">CJ DIA TV</h3>
            </div>
            
            <p className="text-lg text-gray-600 mb-8">
              수익성 악화로 대규모 구조조정
            </p>

            <div className="flex items-center justify-center gap-8 mb-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-gray-900 mb-2">100%</div>
                <div className="text-sm text-gray-600">Before</div>
              </div>
              <div className="text-red-600 text-4xl">→</div>
              <div className="text-center">
                <div className="text-5xl font-bold text-red-600 mb-2">50%</div>
                <div className="text-sm text-gray-600">After</div>
              </div>
            </div>

            <p className="text-center text-gray-600 text-lg">
              소속 크리에이터 절반으로 감축
            </p>
          </motion.div>
        </div>

        {/* Root Causes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gray-50 rounded-3xl p-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            근본적인 문제
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <motion.div
                key={problem.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all hover:shadow-lg"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-red-600">{problem.number}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {problem.title}
                    </h4>
                    <p className="text-gray-600">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Opportunity Callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 p-8 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl border-2 border-blue-200"
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-900">
                → 이것이 우리의 기회입니다
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
