import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [cards, setCards] = useState([])
  const [drawnCards, setDrawnCards] = useState([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [selectedCard, setSelectedCard] = useState(null)
  const [showModal, setShowModal] = useState(false)

  // 模拟卡片数据
  const mockCards = [
    {
      id: 1,
      type: '表情包',
      title: '震惊脸',
      description: '当你看到好吃的时的表情',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20shocked%20face%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 2,
      type: '搞笑事件',
      title: '摔了个狗啃泥',
      description: '走路时踩到香蕉皮，完美演绎了什么叫狗啃泥',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20falling%20on%20banana%20peel%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 3,
      type: '任务',
      title: '学猫叫',
      description: '在大街上学三声猫叫，要逼真',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20meowing%20like%20cat%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 4,
      type: '表情包',
      title: '开心到飞起',
      description: '中彩票后的你',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20happy%20person%20flying%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 5,
      type: '搞笑事件',
      title: '认错人',
      description: '热情地和一个陌生人打招呼，结果发现认错了人',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20greeting%20wrong%20person%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 6,
      type: '任务',
      title: '模仿明星',
      description: '模仿你最喜欢的明星的经典动作',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20imitating%20celebrity%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 7,
      type: '表情包',
      title: '委屈巴巴',
      description: '当你被冤枉时的表情',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20sad%20委屈%20face%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 8,
      type: '搞笑事件',
      title: '吃成大花脸',
      description: '吃蛋糕时不小心把奶油蹭到脸上',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20with%20cake%20on%20face%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 9,
      type: '任务',
      title: '跳广场舞',
      description: '在公园里和大妈们一起跳广场舞',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20dancing%20square%20dance%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 10,
      type: '表情包',
      title: '困成狗',
      description: '熬夜后的你',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20sleepy%20tired%20face%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 11,
      type: '搞笑事件',
      title: '手机掉厕所',
      description: '上厕所时不小心把手机掉进马桶',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20phone%20falling%20in%20toilet%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 12,
      type: '任务',
      title: '街头采访',
      description: '随机采访一个陌生人，问他们今天开心吗',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20interviewing%20stranger%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 13,
      type: '表情包',
      title: '思考人生',
      description: '当你在思考晚饭吃什么时',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20thinking%20deeply%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 14,
      type: '搞笑事件',
      title: '穿错鞋子',
      description: '出门后发现左右脚穿了不同的鞋子',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20wrong%20shoes%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 15,
      type: '任务',
      title: '卖个萌',
      description: '对镜子做三个可爱的表情',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20making%20cute%20faces%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 16,
      type: '表情包',
      title: '愤怒值爆表',
      description: '当你的快递被延迟时',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20angry%20face%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 17,
      type: '搞笑事件',
      title: '撞玻璃门',
      description: '没看到玻璃门，直接撞了上去',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20hitting%20glass%20door%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 18,
      type: '任务',
      title: '唱首歌',
      description: '在大街上唱一首你最喜欢的歌',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20singing%20on%20street%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 19,
      type: '表情包',
      title: '崇拜眼神',
      description: '当你看到偶像时的表情',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20adoring%20expression%20hand-drawn%20sketch%20style&image_size=square'
    },
    {
      id: 20,
      type: '搞笑事件',
      title: '说梦话',
      description: '在课堂上睡着了，还说梦话',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cartoon%20person%20sleeping%20talking%20in%20class%20hand-drawn%20sketch%20style&image_size=square'
    }
  ]

  useEffect(() => {
    setCards(mockCards)
    // 从本地存储加载已抽卡
    const savedDrawnCards = localStorage.getItem('drawnCards')
    if (savedDrawnCards) {
      setDrawnCards(JSON.parse(savedDrawnCards))
    }
  }, [])

  useEffect(() => {
    // 保存已抽卡到本地存储
    localStorage.setItem('drawnCards', JSON.stringify(drawnCards))
  }, [drawnCards])

  const drawCard = () => {
    setIsDrawing(true)
    // 模拟抽卡动画
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * cards.length)
      const drawnCard = cards[randomIndex]
      setDrawnCards(prev => [drawnCard, ...prev])
      setIsDrawing(false)
    }, 1500)
  }

  // 处理卡片点击事件
  const handleCardClick = (card) => {
    setSelectedCard(card)
    setShowModal(true)
  }

  // 关闭模态框
  const closeModal = () => {
    setShowModal(false)
    setSelectedCard(null)
  }

  return (
    <div className="app">
      {/* 全局装饰元素 */}
      <div className="decorative-element global-deco-1">🐱</div>
      <div className="decorative-element global-deco-2">🐶</div>
      <div className="decorative-element global-deco-3">🎨</div>
      <div className="decorative-element global-deco-4">✨</div>
      <div className="decorative-element global-deco-6">🎯</div>
      <div className="decorative-element global-deco-7">🌟</div>
      <div className="decorative-element global-deco-8">🎭</div>

      <header className="app-header">
        <h1>今天你抽了么</h1>
        <p>来抽一发吧！</p>
      </header>

      <main className="app-main">
        <section 
          className="draw-section"
        >
          <button 
            className="draw-button" 
            onClick={drawCard} 
            disabled={isDrawing}
          >
            {isDrawing ? '抽卡中...' : '抽取卡片'} <span className={`dice-icon ${isDrawing ? 'spinning' : ''}`}>🎲</span>
          </button>
        </section>

        <section className="collection-section">
          <h2>已抽卡</h2>
          {drawnCards.length === 0 ? (
            <p className="empty-message">还没有抽卡，快来抽一张吧！</p>
          ) : (
            <div className="cards-grid">
              {drawnCards.map((card, index) => (
                <div key={`${card.id}-${index}`} className="card" onClick={() => handleCardClick(card)} style={{ cursor: 'pointer' }}>
                  <div className="card-image">
                    <img src={card.image} alt={card.title} />
                  </div>
                  <div className="card-info">
                    <div className="card-type">{card.type}</div>
                    <h3 className="card-title">{card.title}</h3>
                    <p className="card-description">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>© 2026 今天你抽了么 - 搞怪抽象系统</p>
      </footer>

      {/* 卡片详情模态框 */}
      {showModal && selectedCard && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>
            <div className="modal-info">
              <h3 className="modal-title">{selectedCard.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App