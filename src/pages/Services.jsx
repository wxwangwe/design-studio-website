import React from 'react'

function Services() {
  const serviceCategories = [
    {
      title: '体验战略咨询',
      subtitle: '找准方向・少走弯路',
      description: '从市场洞察到战略规划，帮你找对方向，少走弯路',
      services: [
        {
          name: '市场与用户研究',
          items: ['用户画像搭建', '需求挖掘与痛点拆解', '竞品分析']
        },
        {
          name: '体验战略规划',
          items: ['品牌定位梳理', '全触点体验架构设计', '增长路径规划']
        },
        {
          name: '体验管理体系',
          items: ['体验指标体系搭建', '产品体验健康度监测', '迭代优化方案输出']
        }
      ],
      deliverables: ['《体验诊断报告》', '《战略规划方案》', '《用户旅程地图》'],
      case: {
        title: '标杆案例：金融机构数字化体验升级',
                client: '区域头部金融科技企业',
        result: [
          '服务效率提升 50%',
          '用户满意度提升 45%',
          '用户流失率下降 25%'
        ]
      }
    },
    {
      title: 'AI 原生与数字化产品设计',
      subtitle: '好用・好看・能落地',
      description: '为 AI 原生产品与数字化系统提供专业设计落地',
      services: [
        {
          name: 'AI 原生产品设计',
          items: ['大模型平台设计', 'AI 智能体交互', '多模态交互设计', '数字人应用设计']
        },
        {
          name: '数字化升级设计',
          items: ['APP / 小程序交互设计', '中后台系统体验升级', '视觉风格重塑']
        },
        {
          name: '设计效率工具',
          items: ['设计系统搭建', '组件库定制', '智能模板设计']
        },
        {
          name: '专项设计服务',
          items: ['适老化创新设计', '智能硬件交互设计', '产品体验重构']
        }
      ],
      deliverables: ['完整设计方案', '可复用组件库', '开发对接文档', '上线支持'],
      case: {
        title: '标杆案例：AI 大模型平台体验全案升级',
        client: '头部 AI 科技企业',
        result: [
          '用户操作效率提升 70%',
          '产研协作周期缩短 35%',
          '体验一致性达 95%'
        ]
      }
    },
    {
      title: '品牌与空间会议全案',
      subtitle: '有面子・有效果・全兜底',
      description: '从品牌设计到会议落地一站式全包，让你省心省力',
      services: [
        {
          name: '品牌视觉设计',
          items: ['品牌 VI 设计', '品牌符号打造', '全场景物料延展']
        },
        {
          name: '会议策划设计',
          items: ['峰会 / 发布会主题创意', '主视觉设计', '舞台 / 展区规划']
        },
        {
          name: '落地执行保障',
          items: ['布展设计深化', '供应商对接', '现场保障']
        }
      ],
      deliverables: ['品牌 VI 全案', '策划方案 + 施工图', '现场执行报告'],
      case: {
        title: '标杆案例：新消费品牌年度峰会全案',
        client: '文创消费品牌',
        result: [
          '现场转化订单 1200 万',
          '品牌曝光提升 300%+',
          '落地还原度 98%'
        ]
      }
    },
    {
      title: '垂直行业解决方案',
      subtitle: '针对性・高适配・强落地',
      description: '深耕多个高增长赛道，提供针对性解决方案',
      industries: [
        {
          name: 'AI 科技赛道',
          description: '服务大模型企业、智能硬件公司、云计算厂商',
          value: '降低使用门槛、提升差异化竞争力'
        },
        {
          name: '能源行业',
          description: '服务三油一管，支撑智能工厂、智慧管网建设',
          value: '我们有独立专区，<a href="/energy" class="text-primary hover:underline">点击查看详情 →</a>'
        },
        {
          name: '银发健康赛道',
          description: '服务康复辅具企业、居家健康平台、适老化机构',
          value: '标杆案例：银发智能康复产品体验设计，用户操作效率提升 60%，复购率增长 35%'
        },
        {
          name: '新消费赛道',
          description: '服务文创品牌、新锐消费品企业、新零售平台',
          value: '强化品牌差异化、提升用户转化'
        },
        {
          name: '金融科技赛道',
          description: '服务中小银行、金融科技公司、数字金融平台',
          value: '兼顾合规与体验、提升服务效率'
        }
      ]
    }
  ]

  const processSteps = [
    {
      phase: '阶段 1：需求诊断',
      duration: '1-2 周',
      ourAction: [
        '1 次深度访谈，聚焦商业目标、目标受众、核心诉求',
        '行业 / 竞品快速调研，输出初步市场环境分析',
        '需求拆解与对齐，明确优先级'
      ],
      deliverables: ['《需求拆解报告》', '《项目可行性分析简版》'],
    },
    {
      phase: '阶段 2：策略共创',
      duration: '2-4 周',
      ourAction: [
        '针对性用户 / 市场研究（按需开展）',
        '输出体验战略框架与创意方向',
        '组织 1-2 次方案沟通会'
      ],
      deliverables: ['《体验战略规划方案》', '创意方向稿', '正式报价单'],
    },
    {
      phase: '阶段 3：设计落地',
      duration: '4-12 周（按项目规模调整）',
      ourAction: [
        '分阶段交付：方向稿 → 内容稿 → 终稿',
        '每周同步进度，避免信息差',
        'AI 辅助提效，缩短周期'
      ],
      deliverables: ['分阶段设计稿', '原型文件 / 施工图纸', '开发对接文档'],
    },
    {
      phase: '阶段 4：落地保障',
      duration: '按项目场景调整',
      ourAction: [
        '产品类：对接开发团队，跟进上线进度',
        '会议类：对接供应商，现场驻场保障',
        '工具类：提供部署指导与使用培训'
      ],
      deliverables: ['上线支持日志 / 现场执行报告', '工具使用手册'],
    },
    {
      phase: '阶段 5：长期服务',
      duration: '持续',
      ourAction: [
        '体验数据跟踪监测（按需）',
        '输出迭代优化建议',
        '年度复盘总结（年度顾问）'
      ],
      deliverables: ['《体验监测报告》', '《迭代优化方案》', '《年度复盘报告》'],
    }
  ]

  const pricing = [
    { type: '体验咨询类（研究 / 诊断 / 战略）', price: '1-18 万元', payment: '签约 30% + 中期 40% + 终验 30%' },
    { type: '产品设计类（APP/AI/设计系统）', price: '8-35 万元', payment: '签约 30% + 中期 40% + 终验 30%' },
    { type: '品牌视觉类（VI / 物料）', price: '5-15 万元', payment: '签约 30% + 中期 40% + 终验 30%' },
    { type: '会议全案类（设计 + 布展）', price: '25-500 万元+', payment: '签约 30% + 搭建前 30% + 终验 40%' },
    { type: '年度顾问服务', price: '20-80 万元 / 年', payment: '签约 50% + 半年 30% + 年末 20%' },
    { type: '驻场设计支持', price: '4-6 万元 / 人 / 月', payment: '按月预付' },
  ]

  const guarantees = [
    {
      title: '时间保障',
      description: '24 小时内响应需求，3 天内输出初步方向，按合同节点 100% 准时交付'
    },
    {
      title: '质量保障',
      description: '创始人全程审核核心成果，落地还原度≥98%，符合行业标准与客户核心诉求'
    },
    {
      title: '风险保障',
      description: '提前预判落地风险，提供备选方案；现场问题 2 小时内响应解决'
    }
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 to-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">核心服务</h1>
          <p className="text-xl text-gray-600">
            全链路设计服务，从战略到落地一站式解决
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-16">
            {serviceCategories.map((category, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-primary/80 text-white px-8 py-6">
                  <h2 className="text-3xl font-bold mb-2">{category.title}</h2>
                  <p className="text-lg text-gray-100">{category.subtitle}</p>
                  <p className="mt-2 text-gray-100">{category.description}</p>
                </div>

                <div className="p-8">
                  {category.services && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                      {category.services.map((service, i) => (
                        <div key={i} className="bg-gray-50 p-5 rounded-xl">
                          <h3 className="text-lg font-bold mb-3">{service.name}</h3>
                          <ul className="space-y-1">
                            {service.items.map((item, j) => (
                              <li key={j} className="text-gray-600 text-sm flex items-center">
                                <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {category.industries && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      {category.industries.map((industry, i) => (
                        <div key={i} className="border border-gray-200 p-5 rounded-xl">
                          <h3 className="text-lg font-bold mb-2">{industry.name}</h3>
                          <p className="text-gray-600 text-sm mb-2">{industry.description}</p>
                          <p className="text-gray-700 text-sm font-medium" dangerouslySetInnerHTML={{ __html: industry.value }} />
                        </div>
                      ))}
                    </div>
                  )}

                  {category.deliverables && (
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">核心交付物：</h4>
                      <div className="flex flex-wrap gap-2">
                        {category.deliverables.map((item, i) => (
                          <span key={i} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {category.case && (
                    <div className="bg-secondary/5 p-6 rounded-xl border border-secondary/20">
                      <h4 className="font-semibold mb-2">{category.case.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">客户：{category.case.client}</p>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {category.case.result.map((result, i) => (
                          <div key={i} className="bg-white p-3 rounded-lg text-center">
                            <span className="font-bold text-primary">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">服务流程</h2>
          <p className="text-center text-lg text-gray-600 mb-12">
            以「客户省心、流程可控、效果可量化」为核心，分 5 个阶段闭环推进
          </p>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {processSteps.map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-xl font-bold text-primary">{step.phase}</h3>
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm mt-2 md:mt-0">
                    {step.duration}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">我们的动作：</h4>
                    <ul className="space-y-2">
                      {step.ourAction.map((action, i) => (
                        <li key={i} className="flex items-start text-gray-700 text-sm">
                          <svg className="w-4 h-4 text-secondary mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">输出物：</h4>
                    <div className="flex flex-wrap gap-2">
                      {step.deliverables.map((item, i) => (
                        <span key={i} className="px-3 py-1 bg-gray-100 rounded text-sm text-gray-700">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Guarantees */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">交付标准</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {guarantees.map((guarantee, idx) => (
              <div key={idx} className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/5 to-white border border-primary/10 card-hover">
                <h3 className="text-xl font-bold mb-3 text-primary">{guarantee.title}</h3>
                <p className="text-gray-600">{guarantee.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-4">服务模式与报价参考</h2>
          <p className="text-center text-gray-600 mb-12">透明无隐形消费，基于价值定价，比传统设计公司低 25%-40%</p>
          
          <div className="max-w-4xl mx-auto overflow-hidden rounded-xl shadow">
            <table className="w-full bg-white">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-6 py-4 text-left">服务类型</th>
                  <th className="px-6 py-4 text-left">报价区间</th>
                  <th className="px-6 py-4 text-left">付款方式</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((item, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-6 py-3 font-medium">{item.type}</td>
                    <td className="px-6 py-3 text-primary font-semibold">{item.price}</td>
                    <td className="px-6 py-3 text-gray-600 text-sm">{item.payment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="max-w-4xl mx-auto mt-8 bg-primary/5 p-6 rounded-xl">
            <h4 className="font-semibold mb-2">定价原则：</h4>
            <ul className="space-y-1 text-gray-700">
              <li>• 价值定价：基于复杂度、人力投入、商业价值制定</li>
              <li>• 性价比优势：比传统设计公司低 25%-40%</li>
              <li>• 灵活调整：可按预算优化服务配置，不降低核心品质</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
