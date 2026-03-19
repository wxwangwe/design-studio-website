import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const services = [
    {
      title: '体验战略咨询',
      subtitle: '找准方向・少走弯路',
      description: '从市场研究到战略规划，帮你找准产品体验方向',
      items: [
        '市场与用户研究：用户画像、需求挖掘、痛点拆解',
        '体验战略规划：品牌定位、全触点架构、增长路径设计',
        '体验管理体系：指标搭建、健康度监测、迭代方案输出',
      ],
    },
    {
      title: 'AI 原生产品设计',
      subtitle: '好用・好看・能落地',
      description: 'AI 原生产品与数字化升级体验设计',
      items: [
        'AI 原生产品：大模型平台、AI 智能体、多模态交互',
        '数字化升级：APP / 中后台系统交互与视觉设计',
        '效率工具：设计系统、组件库、智能模板定制',
      ],
    },
    {
      title: '品牌与空间会议全案',
      subtitle: '有面子・有效果・全兜底',
      description: '从品牌设计到会议落地一站式服务',
      items: [
        '品牌视觉：VI 设计、品牌符号、全场景物料延展',
        '会议策划：峰会 / 发布会主题创意与空间规划',
        '落地执行：布展设计、供应商对接、现场保障',
      ],
    },
    {
      title: '垂直行业解决方案',
      subtitle: '针对性・高适配・强落地',
      description: '深耕多个高增长赛道，提供专业定制方案',
      items: [
        'AI 科技：大模型平台设计、AI 应用适配',
        '能源行业：智能工厂、智慧管网、安全管控',
        '银发健康：适老化产品设计、康复体验优化',
      ],
    },
  ]

  const advantages = [
    {
      number: '1',
      title: '大厂标准交付',
      description: '团队源自头部企业，专业体系成熟，交付质量稳定可靠',
    },
    {
      number: '2',
      title: '全链路无断点',
      description: '覆盖线上产品 + 线下空间 + 会议落地，避免服务脱节',
    },
    {
      number: '3',
      title: 'AI 原生基因',
      description: '深度理解智能产品设计逻辑，适配大模型时代体验需求',
    },
    {
      number: '4',
      title: '商业价值导向',
      description: '所有设计以用户增长、效率提升、成本优化为核心目标',
    },
    {
      number: '5',
      title: '落地能力保障',
      description: '全程跟进对接，提供落地辅导与效果跟踪，不做虚方案',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/90 text-white py-20 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            AI 原生体验・设计驱动商业增长
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
            王小旺设计工作室是一家聚焦「AI 原生体验」的全链路设计咨询机构
          </p>
          <p className="text-lg mb-12 text-gray-200">
            大厂级专业・全链路落地・效果可量化
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/energy" className="btn-primary bg-white text-primary hover:bg-gray-100">
              了解能源专区
            </Link>
            <Link to="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary">
              咨询合作
            </Link>
          </div>
        </div>
      </section>

      {/* About Summary */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">关于我们</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              由拥有 15 年互联网头部大厂产品设计与管理经验的王小旺先生创立。
              我们以「AI 原生设计体系」为核心资产，融合全球设计思维与商业视角，
              专注为企业提供四大核心服务，覆盖 AI 科技、能源、银发健康、新消费、金融科技等高增长赛道。
            </p>
            <div className="mt-8">
              <Link to="/about" className="text-primary hover:underline font-medium">
                了解更多创始人故事 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">核心业务体系</h2>
            <p className="text-lg text-gray-600">
              从战略咨询到落地执行，提供全链路设计服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg card-hover"
              >
                <h3 className="text-2xl font-bold mb-2 text-primary">{service.title}</h3>
                <p className="text-secondary font-semibold mb-4">{service.subtitle}</p>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-secondary mt-1 mr-2 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              查看全部服务详情
            </Link>
          </div>
        </div>
      </section>

      {/* Energy Focus */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  能源行业 <span className="text-primary">专属专区</span>
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  聚焦能源行业数字化转型，深度适配 "三油一管" 战略需求，
                  为智能工厂建设、智慧管网运营、安全生产管控、绿色低碳转型提供专属设计解决方案。
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <svg className="w-5 h-5 text-primary mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>智能工厂全流程体验升级</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 text-primary mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>智慧管网运营体验优化</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 text-primary mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>安全生产智能管控体系</span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 text-primary mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>绿色低碳转型数字化支撑</span>
                  </li>
                </ul>
                <Link to="/energy" className="btn-primary">
                  查看能源专区详情
                </Link>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <blockquote className="text-gray-700 italic">
                  <p className="text-lg mb-4">
                    "我们致力于成为 '三油一管' 数智化转型的长期合作伙伴，以设计驱动效率提升、安全保障、成本优化，助力能源行业高质量发展。"
                  </p>
                  <footer className="text-right font-semibold text-gray-900">
                    — 王小旺 创始人
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">我们的核心优势</h2>
            <p className="text-lg text-gray-600">
              为什么选择王小旺设计工作室
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow card-hover">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-bold text-primary">{advantage.number}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">准备好开始你的项目了吗？</h2>
          <p className="text-xl mb-8 text-gray-100">
            我们提供定制化解决方案，创始人全程直管，保障交付效果
          </p>
          <Link to="/contact" className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            立即咨询合作
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
