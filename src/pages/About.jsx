import React from 'react'
import founderImage from '../assets/founder.jpg'

function About() {
  const achievements = [
    '团队管理：曾任跨多职能团队负责人，累计管理 200+ 人，峰值 105 人，获企业「绩优奖、最佳经理奖」等顶级荣誉',
    '业务赋能：牵头百度智能云核心门户矩阵战略升级，负责 300+ 款产品全生命周期体验管理，支撑十数家央国企高价值项目交付',
    '体系搭建：构建产品全链路迭代管理体系与体验健康度评价系统，发布 28+ 设计规范 / 白皮书，搭建企业级设计中台，创造百万级商业收益',
    '行业影响：全国信标委核心成员，牵头发布国家级体验度量标准；带领团队获德国红点、iF 大奖，申报专利 50+ 项，IXDC 峰会主讲人',
  ]

  const experience = [
    {
      company: '百度智能云',
      position: '用户体验部 & 官网业务线负责人',
      period: '2020.09 – 2025.11',
      description: '主导大模型产品矩阵搭建、官网全旅程改版、AI 应用创新',
    },
    {
      company: '百度移动生态',
      position: '百度营销 To B 体验总负责人',
      period: '2013.11 – 2020.09',
      description: '优化 48+ 款营销产品，投放效率提升 3 倍，满意度达历史最高 84 分',
    },
    {
      company: '搜狐焦点 / 用友医疗',
      position: '产品经理 / 交互设计师',
      period: '2009.08 – 2013.11',
      description: '主导多款核心产品从 0 到 1 落地，获省部级奖项',
    },
  ]

  const coreValues = [
    {
      title: '大厂标准',
      description: '源自百度顶级设计体系，专业交付有保障',
    },
    {
      title: '效果可量化',
      description: '所有设计都围绕商业目标，用数据说话',
    },
    {
      title: '全链路落地',
      description: '从战略到执行，全程跟进不脱节',
    },
    {
      title: 'AI 原生基因',
      description: '深度理解大模型时代产品设计逻辑',
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 to-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">关于我们</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              王小旺设计工作室是一家聚焦「AI 原生体验」的全链路设计咨询机构，
              由拥有 15 年互联网头部大厂产品设计与管理经验的王小旺先生创立。
            </p>
          </div>
        </div>
      </section>

      {/* Studio Intro */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg">
              <h2 className="text-3xl font-bold mb-6">工作室简介</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                我们以「AI 原生设计体系」为核心资产，融合全球设计思维与商业视角，
                专注为企业提供「体验战略咨询、AI 产品创新设计、品牌与空间会议全案、垂直行业解决方案」四大核心服务，
                覆盖 AI 科技、能源、银发健康、新消费、金融科技等高增长赛道。
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                工作室采用「大厂资深专家 + AI 协同」的轻资产高效模式，
                既保证了大厂级的专业交付品质，又通过无冗余成本的灵活运作，
                为客户提供高性价比的一站式解决方案，最终实现「产品体验升级、品牌价值增长、商业目标达成」的核心诉求。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">我们的核心理念</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow text-center card-hover">
                <h3 className="text-xl font-bold mb-3 text-primary">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">创始人介绍</h2>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">核心标签</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">15 年大厂深耕</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">AI 原生体验 / To B 产品专家</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">跨职能团队管理标杆</span>
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">行业标准制定者</span>
                </div>
              </div>
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">核心成就</h3>
                <ul className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">职业履历</h3>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="relative pl-6 pb-6 border-l-2 border-primary last:pb-0">
                    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                    <div className="bg-white p-5 rounded-lg shadow-sm">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                        <h4 className="text-lg font-bold">{exp.company}</h4>
                        <span className="text-sm text-primary font-medium">{exp.period}</span>
                      </div>
                      <p className="text-gray-700 font-medium mb-1">{exp.position}</p>
                      <p className="text-gray-600 text-sm">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src={founderImage} alt="王小旺 - 创始人" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Model */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">团队配置模式</h2>
            <p className="text-center text-lg text-gray-600 mb-12">
              创业初期采用轻资产 OPC 模式，高效灵活，聚焦交付；稳定盈利后逐步扩充全职团队
            </p>
            <div className="bg-white p-8 rounded-xl shadow">
              <h3 className="text-xl font-bold mb-4">阶段 1：轻资产 OPC 模式</h3>
              <p className="text-gray-600 mb-6">创始人统筹全局，AI 助手提效，签约外包专家补执行，无冗余岗位，聚焦「签单 + 交付」两大核心。</p>
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-gray-50 rounded">
                  <span className="font-medium">创始人 / CEO</span>
                  <span className="text-gray-600">直管所有环节，战略决策 + 项目审核</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded">
                  <span className="font-medium">AI 智能助手</span>
                  <span className="text-gray-600">需求拆解、设计初稿、流程跟踪，提效 30%+</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded">
                  <span className="font-medium">签约资深专家</span>
                  <span className="text-gray-600">用户研究、设计执行、技术对接</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded">
                  <span className="font-medium">商务助理</span>
                  <span className="text-gray-600">合同拟定、客户跟进、案例整理</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
