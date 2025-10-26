export default function Results() {
    const results = [
        {
            amount: '月5万円',
            period: '開始3ヶ月',
            profile: '大学生 Aさん（22歳）',
            description: 'バイト代わりにスタート。今では月5万円の副収入を安定して稼げています！',
            followers: 'フォロワー：2,500人'
        },
        {
            amount: '月15万円',
            period: '開始6ヶ月',
            profile: '主婦 Bさん（34歳）',
            description: '子育ての合間に実践。家計の足しになって本当に助かっています。',
            followers: 'フォロワー：8,000人'
        },
        {
            amount: '月30万円',
            period: '開始1年',
            profile: '会社員 Cさん（28歳）',
            description: 'Premiumプランで本格的に。今では独立も視野に入れています！',
            followers: 'フォロワー：25,000人'
        }
    ]

    return (
        <section className="py-20 px-4 bg-[#EDEAE6]">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">
                        実際の成果事例
                    </h2>
                    <p className="text-lg text-[#666666]">
                        サロンメンバーの実績をご紹介します
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {results.map((result, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            <div className="bg-[#A2E1C3] text-[#333333] font-bold text-2xl py-3 px-4 rounded-xl text-center mb-4">
                                {result.amount}
                            </div>
                            <div className="text-center mb-4">
                                <span className="bg-[#FFE4D6] text-[#333333] px-3 py-1 rounded-full text-sm font-semibold">
                                    {result.period}で達成
                                </span>
                            </div>
                            <div className="space-y-3">
                                <p className="font-bold text-[#333333] text-center">{result.profile}</p>
                                <p className="text-sm text-[#666666]">{result.description}</p>
                                <p className="text-sm text-[#A2E1C3] font-semibold text-center">
                                    {result.followers}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-gradient-to-r from-[#A2E1C3] to-[#FFE4D6] p-8 md:p-12 rounded-3xl shadow-xl">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[#333333] mb-4">
                                なぜ結果が出るのか？
                            </h3>
                            <p className="text-[#333333] mb-6">
                                得トクサロンでは、ただノウハウを教えるだけではありません。
                                一人ひとりに寄り添った実践的なサポートで、確実に成果につなげます。
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2">
                                    <span className="text-2xl">📚</span>
                                    <span className="text-[#333333] font-semibold">実践的なノウハウ提供</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-2xl">👥</span>
                                    <span className="text-[#333333] font-semibold">継続的なサポート体制</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-2xl">🤝</span>
                                    <span className="text-[#333333] font-semibold">仲間と切磋琢磨できる環境</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl">
                            <div className="text-center space-y-4">
                                <div className="text-5xl">📈</div>
                                <p className="text-xl font-bold text-[#333333]">
                                    サロン平均実績
                                </p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-3xl font-bold text-[#A2E1C3]">93%</p>
                                        <p className="text-sm text-[#666666]">収益化成功率</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-bold text-[#A2E1C3]">6ヶ月</p>
                                        <p className="text-sm text-[#666666]">平均達成期間</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}