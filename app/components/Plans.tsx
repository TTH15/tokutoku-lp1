export default function Plans() {
    const plans = [
        {
            name: 'Light',
            subtitle: 'ちょっとお得に生きる',
            price: '120,000',
            monthly: '0',
            recommended: false,
            color: 'bg-[#F5F3F0]',
            accent: 'text-[#A2E1C3]',
            target: '大学生・お得に生活したい方向け',
            features: [
                { text: 'コミュニティ参加', included: true },
                { text: '基礎ノウハウ提供', included: true },
                { text: 'フォロワー1,000人までサポート', included: true },
                { text: '公式LINE相談', included: true },
                { text: '個別電話サポート', included: false },
                { text: '優先サポート', included: false },
                { text: '独立支援', included: false }
            ]
        },
        {
            name: 'Standard',
            subtitle: '副業で稼ぐ',
            price: '120,000',
            monthly: '10,000',
            recommended: true,
            color: 'bg-gradient-to-br from-[#A2E1C3] to-[#8DD1AD]',
            accent: 'text-white',
            target: '副業初心者・安定収入を目指す方向け',
            features: [
                { text: 'コミュニティ参加', included: true },
                { text: '実践的ノウハウ提供', included: true },
                { text: '副収入獲得まで徹底サポート', included: true },
                { text: '公式LINE優先対応', included: true },
                { text: '月3回まで電話サポート（15分/回）', included: true },
                { text: '案件紹介サポート', included: true },
                { text: '独立支援', included: false }
            ]
        },
        {
            name: 'Premium',
            subtitle: '起業・独立を目指す',
            price: '500,000',
            monthly: '10,000',
            recommended: false,
            color: 'bg-gradient-to-br from-[#FFE4D6] to-[#FFD4B8]',
            accent: 'text-[#333333]',
            target: '本格的に稼ぎたい・講師を目指す方向け',
            features: [
                { text: 'コミュニティ参加', included: true },
                { text: '総合的ノウハウ提供', included: true },
                { text: '起業・独立まで完全サポート', included: true },
                { text: '公式LINE最優先対応', included: true },
                { text: '電話・Zoom対応無制限', included: true },
                { text: '講師育成プログラム', included: true },
                { text: '高額案件の優先紹介', included: true }
            ]
        }
    ]

    return (
        <section id="plans" className="py-20 px-4 bg-white">
            <div className="container mx-auto max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">
                        あなたに合ったプランを選ぼう
                    </h2>
                    <p className="text-lg text-[#666666]">
                        目的に応じて3つのプランをご用意しています
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${plan.recommended ? 'transform md:-translate-y-4 border-4 border-[#A2E1C3]' : ''
                                }`}
                        >
                            {plan.recommended && (
                                <div className="absolute top-0 right-0 bg-[#A2E1C3] text-white px-6 py-2 text-sm font-bold rounded-bl-2xl">
                                    おすすめ！
                                </div>
                            )}

                            <div className={`${plan.color} p-8`}>
                                <h3 className="text-3xl font-bold text-[#333333] mb-2">
                                    {plan.name}
                                </h3>
                                <p className="text-sm text-[#666666] mb-6">{plan.subtitle}</p>

                                <div className="mb-6">
                                    <div className="flex items-end mb-2">
                                        <span className="text-4xl font-bold text-[#333333]">¥{parseInt(plan.price).toLocaleString()}</span>
                                    </div>
                                    <p className="text-sm text-[#666666]">入会費</p>

                                    {plan.monthly !== '0' && (
                                        <div className="mt-4">
                                            <div className="flex items-end">
                                                <span className="text-2xl font-bold text-[#333333]">¥{parseInt(plan.monthly).toLocaleString()}</span>
                                                <span className="text-sm text-[#666666] ml-2">/月</span>
                                            </div>
                                            <p className="text-sm text-[#666666]">月額費</p>
                                        </div>
                                    )}
                                    {plan.monthly === '0' && (
                                        <div className="mt-4">
                                            <div className="flex items-center">
                                                <span className="text-2xl font-bold text-[#A2E1C3]">月額永久無料</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="bg-white/50 p-4 rounded-xl mb-6">
                                    <p className="text-sm font-semibold text-[#333333] text-center">
                                        {plan.target}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white p-8">
                                <div className="space-y-3 mb-8">
                                    {plan.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-start space-x-3">
                                            <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${feature.included ? 'bg-[#A2E1C3]' : 'bg-gray-200'
                                                }`}>
                                                {feature.included ? (
                                                    <span className="text-white text-xs">✓</span>
                                                ) : (
                                                    <span className="text-gray-400 text-xs">−</span>
                                                )}
                                            </div>
                                            <span className={`text-sm ${feature.included ? 'text-[#333333]' : 'text-gray-400'
                                                }`}>
                                                {feature.text}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <a
                                    href="#line"
                                    className={`block w-full text-center py-4 rounded-full font-bold transition-all duration-300 ${plan.recommended
                                            ? 'bg-[#A2E1C3] text-white hover:bg-[#8DD1AD] shadow-lg hover:shadow-xl'
                                            : 'bg-[#F5F3F0] text-[#333333] hover:bg-[#FFE4D6]'
                                        }`}
                                >
                                    このプランで始める
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center bg-[#F5F3F0] p-6 rounded-2xl max-w-3xl mx-auto">
                    <p className="text-sm text-[#666666]">
                        ※ 料金は全て税込表示です<br />
                        ※ プラン変更は公式LINEよりいつでも可能です
                    </p>
                </div>
            </div>
        </section>
    )
}