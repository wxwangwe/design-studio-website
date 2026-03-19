import React from 'react'

function Energy() {
  const services = [
    {
      title: '智能工厂全流程体验升级',
      description: '适配 "人机协同" 作业模式，打通数据链路，支撑生产实时寻优',
      services: [
        '智能生产系统：炼化/油气田生产调度平台、实时优化（RTO）系统交互设计',
        '数字孪生工厂：3D 可视化交互规划，打通 "数据 - 场景 - 决策" 链路',
        '设备管理平台：预知性维修系统体验设计，实现从 "事后检修" 到 "主动预警" 的转型',
      ],
      caseResult: [
        '生产操作效率提升 40%，单班作业时间缩短 25%',
        '设备故障预警响应时间缩短 50%，维护成本降低 30%',
        '系统成功通过智能工厂梯度培育评审',
      ],
    },
    {
      title: '智慧管网运营体验优化',
      description: '聚焦泄漏预警、智能调控、第三方施工管控，提升管网运营效率与安全',
      services: [
        '管网监控平台：SCADA 系统、GIS 地理信息系统交互升级，强化泄漏预警核心功能',
        '智能巡检体系：5G 巡检机器人、无人机巡检配套平台设计，简化数据采集分析流程',
        '多介质输送：氢能/氨等新型能源储运系统界面设计，适配多介质管网运营需求',
      ],
      caseResult: [
        '泄漏定位精度提升至米级，预警响应效率提升 60%',
        '结合管网大模型实现智能辅助决策，管输效率提升 15%',
        '适配国家管网 "AI + 调控" 模式，支持 15 天内管道存量预测与智能调度',
      ],
    },
    {
      title: '安全生产智能管控体系',
      description: '降低人员风险，提升安全隐患识别准确率，保障生产安全',
      services: [
        '安全监测平台：风险分区可视化、违规操作智能识别、有毒有害气体泄漏预警设计',
        '应急处置系统：突发事件响应流程数字化，优化告警分级与协同指挥交互逻辑',
        '人员管理系统：作业许可审批流程简化，员工安全培训数字化平台设计',
      ],
      caseResult: [
        '安全隐患识别准确率提升至 95%，漏检率下降 80%',
        '一线员工巡检工作量减少 60%，避免人员暴露于高风险环境',
        '劳动强度显著降低，合规性大幅提升',
      ],
    },
    {
      title: '绿色低碳转型数字化支撑',
      description: '支撑双碳目标落地，实现减排效果量化监测与优化',
      services: [
        '节能降碳平台：全流程能耗监测、碳排放双控管理系统设计',
        'CCUS 项目：碳捕集、运输、封存全链条数字化平台交互设计',
        '氢能储运：氢气管网输送监控、加氢站运营系统界面优化',
      ],
      caseResult: [
        '实现碳减排量实时核算与可视化展示，数据准确率达 98%',
        '优化注入参数调节界面，助力二氧化碳混相驱效率提升 10%',
        '支撑低碳转型考核指标落地，适配绿色能源生态圈建设',
      ],
    },
  ]

  const advantages = [
    {
      title: '行业深度适配能力',
      points: [
        '懂业务：深耕能源行业数字化转型需求，适配 "三油一管" 战略规划',
        '懂技术：深度融合 AI、数字孪生、5G 等新技术，保障方案落地可行性',
        '懂标准：适配石化行业智能制造标准体系、管网安全运营规范，确保合规性',
      ],
    },
    {
      title: '大厂级实战交付经验',
      points: [
        '核心成员源自头部科技企业，曾主导十数家央国企能源类项目交付',
        '参与制定国家级智能云服务用户体验度量标准，多个案例获国际设计大奖',
        '自研能源行业组件库，复用率超 85%，跨团队协作效率提升 70%',
      ],
    },
    {
      title: '全链路落地保障',
      points: [
        '端到端服务：从需求诊断到上线运维，全程跟进，不做 "虚方案"',
        '数据驱动优化：搭建体验健康度评价系统，持续跟踪核心指标变化',
        '灵活合作模式：适配央国企项目流程，提供多种合作方式选择',
      ],
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/90 to-primary text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            能源行业专属解决方案
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-100">
            数智赋能・全链路助力三油一管高质量发展
          </p>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            聚焦能源行业的 AI 原生体验全链路设计咨询机构
            <br />
            大厂标准交付・行业场景适配・全流程落地保障・商业价值导向
          </p>
        </div>
      </section>

      {/* Industry Understanding */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">我们读懂 "三油一管" 的战略与痛点</h2>
            
            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-xl font-semibold mb-4">核心战略契合</h3>
              <p className="mb-4 text-gray-700">紧跟 "十五五" 发展蓝图，深度匹配四大核心方向：</p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span><strong>增储上产与高效供给</strong>：助力油气勘探开发、管网输送全流程效率提升，支撑能源保供 "顶梁柱" 职责</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span><strong>数智化转型攻坚</strong>：适配 "人工智能 +" 专项行动，推动从 "经验驱动" 向 "数据驱动" 升级</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span><strong>绿色低碳转型</strong>：响应 "双碳" 目标，支撑 CCUS、氢能储运等新兴业务场景落地</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-primary mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span><strong>"全国一张网" 优化</strong>：助力管网互联互通、多介质输送体系建设，提升管网运营韧性</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-xl font-semibold mb-4">行业核心痛点破解</h3>
              <p className="mb-4 text-gray-700">针对能源行业特性，精准解决五大核心痛点：</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <strong>生产场景</strong>
                  <p className="text-sm text-gray-600">智能装备与系统适配性差，操作流程繁琐，一线作业强度高、安全风险大</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <strong>数据协同</strong>
                  <p className="text-sm text-gray-600">跨系统数据壁垒严重，标准不统一，"信息孤岛" 制约数字化价值释放</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <strong>运维管理</strong>
                  <p className="text-sm text-gray-600">设备维护依赖人工经验，故障预警滞后，缺乏全生命周期智能管控体系</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <strong>转型落地</strong>
                  <p className="text-sm text-gray-600">新技术与业务场景融合不深，"重建设、轻落地" 导致系统闲置</p>
                </div>
                <div className="bg-white p-4 rounded-lg md:col-span-2">
                  <strong>绿色发展</strong>
                  <p className="text-sm text-gray-600">节能降碳缺乏全流程数据支撑，减排效果难以量化监测</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">专属解决方案・覆盖能源全业务场景</h2>
          
          <div className="space-y-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-primary">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <h4 className="font-semibold mb-3">核心服务：</h4>
                    <ul className="space-y-2">
                      {service.services.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <svg className="w-5 h-5 text-secondary mt-1 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-primary/5 p-6 rounded-lg">
                    <h4 className="font-semibold mb-4 text-primary">实战案例成果：</h4>
                    <ul className="space-y-3">
                      {service.caseResult.map((result, i) => (
                        <li key={i} className="flex items-center">
                          <div className="w-3 h-3 bg-secondary rounded-full mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700 font-medium">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-4">数字化平台标准化建设</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <strong>设计系统搭建</strong>
                <p className="text-sm text-gray-600 mt-1">统一 "管网/油田/炼化" 场景 UI 组件库，降低跨项目复用成本</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <strong>数据标准适配</strong>
                <p className="text-sm text-gray-600 mt-1">按能源行业数据治理规范，优化数据录入、整合、分析交互流程</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <strong>信创适配改造</strong>
                <p className="text-sm text-gray-600 mt-1">现有系统界面适配国产化软硬件，保障数据安全自主可控</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">为什么选择我们・三大核心优势</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="bg-gradient-to-br from-primary/5 to-white p-6 rounded-xl border border-primary/10 card-hover">
                <h3 className="text-xl font-bold mb-4 text-primary">{advantage.title}</h3>
                <ul className="space-y-3">
                  {advantage.points.map((point, i) => (
                    <li key={i} className="text-gray-700">
                      <span className="w-2 h-2 bg-secondary inline-block rounded-full mr-2"></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">合作共赢・共筑能源高质量发展</h2>
          <p className="text-xl mb-8 text-gray-100 max-w-3xl mx-auto">
            我们致力于成为 "三油一管" 数智化转型的长期合作伙伴，以 "设计驱动效率提升、安全保障、成本优化" 为核心，助力智能工厂梯度培育、智慧管网效率提升、绿色低碳转型落地。
          </p>
          <div className="bg-white/10 p-6 rounded-xl max-w-2xl mx-auto mb-8">
            <blockquote className="italic">
              "以 AI 原生体验设计，为能源动脉注入数智新动能，助力 '三油一管' 在 '十五五' 新征程上实现高质量发展！"
            </blockquote>
          </div>
          <a href="/contact" className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            洽谈合作需求
          </a>
        </div>
      </section>
    </>
  )
}

export default Energy
