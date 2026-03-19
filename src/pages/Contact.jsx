import React from 'react'

function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/10 to-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">合作咨询</h1>
          <p className="text-xl text-gray-600">
            如需洽谈项目合作、年度顾问、峰会全案、体验升级等需求，欢迎直接联系
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold mb-6">联系信息</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">联系人</h3>
                    <p className="text-gray-600">王小旺（创始人）</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">联系电话</h3>
                    <p className="text-gray-600">[请在此填写联系电话]</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">邮箱</h3>
                    <p className="text-gray-600">[请在此填写邮箱地址]</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">工作室地址</h3>
                    <p className="text-gray-600">[请在此填写工作室地址]</p>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <h4 className="font-semibold mb-2 text-primary">核心承诺</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      创始人直管所有核心项目
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      24 小时内需求响应
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      3 天内输出初步方案
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      专业落地，效果可量化
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-primary/80 text-white p-8 rounded-xl shadow-lg flex flex-col justify-center">
                <h2 className="text-2xl font-bold mb-6">我们能帮你</h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <strong className="block mb-1">AI 产品体验升级</strong>
                      <span className="text-sm text-gray-100">为大模型、AI 智能体等产品提供专业体验设计</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <strong className="block mb-1">能源行业数字化转型</strong>
                      <span className="text-sm text-gray-100">智能工厂、智慧管网、安全管控专属方案</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <strong className="block mb-1">峰会 / 发布会全案</strong>
                      <span className="text-sm text-gray-100">从设计到落地一站式服务，全兜底省心</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <div>
                      <strong className="block mb-1">体验战略咨询</strong>
                      <span className="text-sm text-gray-100">找对方向，少走弯路，提升商业回报</span>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 p-6 bg-white/10 rounded-lg">
                  <blockquote className="italic">
                    "我们将根据您的具体情况，提供定制化解决方案与精准报价，全程专业兜底、效果有保障！"
                  </blockquote>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-gray-50 p-8 rounded-xl text-center">
              <h3 className="text-2xl font-bold mb-4">合作流程说明</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-white p-4 rounded-lg">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">1</div>
                  <p className="font-medium">初步沟通</p>
                  <p className="text-sm text-gray-600 mt-1">明确需求与预算</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">2</div>
                  <p className="font-medium">需求诊断</p>
                  <p className="text-sm text-gray-600 mt-1">输出方案框架与报价</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">3</div>
                  <p className="font-medium">签订合同</p>
                  <p className="text-sm text-gray-600 mt-1">明确范围与交付节点</p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">4</div>
                  <p className="font-medium">项目启动</p>
                  <p className="text-sm text-gray-600 mt-1">分阶段交付推进</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
