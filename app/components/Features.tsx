export default function Features() {
    const features = [
        {
            icon: '📚',
            title: '体系的なカリキュラム',
            description: 'SNS運用の基礎から応用まで、段階的に学べる充実のコンテンツを提供。初心者でも安心して始められます。'
        },
        {
            icon: '👥',
            title: '活発なコミュニティ',
            description: '同じ目標を持つ仲間と情報交換。励まし合いながら成長できる環境が整っています。'
        },
        {
            icon: '🎯',
            title: '案件マッチング',
            description: '飲食店との独自ネットワークで、あなたに合った案件をご紹介。効率的に収益化を実現します。'
        },
        {
            icon: '📱',
            title: '充実のサポート体制',
            description: 'LINE・電話・Zoomで手厚くサポート。分からないことはいつでも相談できます。'
        },
        {
            icon: '📈',
            title: 'データ分析サポート',
            description: 'あなたの投稿を分析し、改善点を提案。確実にフォロワーを増やすお手伝いをします。'
        },
        {
            icon: '🎓',
            title: '定期勉強会・イベント',
            description: '月1回のオンライン勉強会や、成功者を招いた特別イベントを開催。最新情報をキャッチアップ。'
        }
    ]

    return (
        <section className="py-20 px-4 bg-gradient-to-b from-white to-[#EDEAE6]">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">
                        得トクサロンの特徴
                    </h2>
                    <p className="text-lg text-[#666666]">
                        充実のサポートであなたの成功を全力で応援します
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="text-5xl mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-bold text-[#333333] mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-[#666666]">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-white p-8 md:p-12 rounded-3xl shadow-xl">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl md:text-3xl font-bold text-[#333333] mb-4">
                            運営会社について
                        </h3>
                        <p className="text-[#666666]">
                            安心してご参加いただける運営体制です
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-[#A2E1C3] rounded-full flex items-center justify-center">
                                    <span className="text-2xl">🏢</span>
                                </div>
                                <div>
                                    <p className="font-bold text-[#333333] mb-1">運営会社</p>
                                    <p className="text-[#666666]">株式会社トクトク・パートナーズ</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-[#A2E1C3] rounded-full flex items-center justify-center">
                                    <span className="text-2xl">👨‍💼</span>
                                </div>
                                <div>
                                    <p className="font-bold text-[#333333] mb-1">代表講師</p>
                                    <p className="text-[#666666]">山田 太郎</p>
                                    <p className="text-sm text-[#999999] mt-1">元大手SNSマーケティング会社勤務。<br />フォロワー10万人超のインフルエンサー</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-[#FFE4D6] rounded-full flex items-center justify-center">
                                    <span className="text-2xl">📊</span>
                                </div>
                                <div>
                                    <p className="font-bold text-[#333333] mb-1">実績</p>
                                    <p className="text-[#666666]">
                                        サロン運営3年、会員数1,200名以上<br />
                                        提携飲食店300店舗以上
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-[#FFE4D6] rounded-full flex items-center justify-center">
                                    <span className="text-2xl">🏆</span>
                                </div>
                                <div>
                                    <p className="font-bold text-[#333333] mb-1">受賞歴</p>
                                    <p className="text-[#666666]">
                                        2024年度 ベストオンラインサロン賞<br />
                                        2023年度 副業支援サービス部門1位
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}