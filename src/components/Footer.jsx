import React from 'react'

function Footer() {
  return (
    <footer className="bg-dark text-white py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">王小旺设计工作室</h3>
            <p className="text-gray-400 mb-4">
              AI 原生体验・设计驱动商业增长
            </p>
            <p className="text-gray-400">
              大厂级专业・全链路落地・效果可量化
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">核心业务</h4>
            <ul className="space-y-2 text-gray-400">
              <li>体验战略咨询</li>
              <li>AI 原生产品设计</li>
              <li>品牌与空间会议全案</li>
              <li>能源行业数字化体验升级</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">联系我们</h4>
            <ul className="space-y-2 text-gray-400">
              <li>创始人：王小旺</li>
              <li>邮箱：[请填写邮箱]</li>
              <li>电话：[请填写电话]</li>
              <li>地址：[请填写地址]</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500">
          <p>© {new Date().getFullYear()} 王小旺设计工作室. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
