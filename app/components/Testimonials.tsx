export default function Testimonials() {
    const testimonials = [
        {
            name: '佐藤 花子さん',
            age: '21歳',
            occupation: '大学生',
            plan: 'Standard',
            image: '👩',
            rating: 5,
            comment: '最初は不安でしたが、サポートが丁寧で安心できました！今では月5万円の副収入があり、学費の足しになっています。同世代の仲間もできて楽しいです。',
            achievement: '3ヶ月で月5万円達成'
        },
        {
            name: '田中 美咲さん',
            age: '35歳',
            occupation: '主婦',
            plan: 'Standard',
            image: '👩‍🦰',
            rating: 5,
            comment: '子育ての合間にできるのが魅力的でした。最初は1,000フォロワーから始めて、今では8,000人超え！家計が楽になって夫も喜んでいます。',
            achievement: '半年で月15万円達成'
        },
        {
            name: '鈴木 健太さん',
            age: '28歳',
            occupation: '会社員',
            plan: 'Premium',
            image: '👨',
            rating: 5,
            comment: 'Premiumプランで本気で取り組んでいます。今では本業の収入を超えそうなほど。独立も視野に入れて講師を目指しています！',
            achievement: '1年で月30万円達成'
        },
        {
            name: '山本 りなさん',
            age: '26歳',
            occupation: 'フリーター',
            plan: 'Light',
            image: '👩‍🦱',
            rating: 4,
            comment: 'まずはLightプランでお得に生活できればと思って始めました。無料でご飯が食べられるようになって、生活費がかなり浮きました！',
            achievement: '食費が月3万円削減'
        },
        {
            name: '伊藤 翔太さん',
            age: '32歳',
            occupation: '会社員',
            plan: 'Standard',
            image: '👨‍💼',
            rating: 5,
            comment: '副業としてスタート。飲食店との繋がりもでき、本業にも良い影響が。月10万円の副収入で生活にゆとりができました。',
            achievement: '4ヶ月で月10万円達成'
        },
        {
            name: '中村 あゆみさん',
            age: '23歳',
            occupation: '大学院生',
            plan: 'Light',
            image: '👩‍🎓',
            rating: 5,
            comment: '研究で忙しいですが、食事のついでにできるのが良いです。コミュニティの雰囲気も温かくて、気軽に相談できます。',
            achievement: '無料で月20食以上'
        }
    ]

    return (
        <section className="py-20 px-4 bg-[#EDEAE6]">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">
                        メンバーの声
                    </h2>
                    <p className="text-lg text-[#666666]">
                        実際にサロンに参加されている方々の生の声をお届けします
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex items-center space-x-3 mb-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#A2E1C3] to-[#FFE4D6] rounded-full flex items-center justify-center text-3xl">
                                    {testimonial.image}
                                </div>
                                <div>
                                    <p className="font-bold text-[#333333]">{testimonial.name}</p>
                                    <p className="text-sm text-[#666666]">{testimonial.age} / {testimonial.occupation}</p>
                                    <p className="text-xs text-[#A2E1C3] font-semibold mt-1">{testimonial.plan}プラン</p>
                                </div>
                            </div>

                            <div className="flex mb-3">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className="text-yellow-400 text-xl">★</span>
                                ))}
                            </div>

                            <p className="text-[#666666] mb-4 text-sm leading-relaxed">
                                {testimonial.comment}
                            </p>

                            <div className="bg-[#F5F3F0] px-4 py-2 rounded-lg">
                                <p className="text-sm font-semibold text-[#A2E1C3] text-center">
                                    {testimonial.achievement}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto">
                    <p className="text-lg font-bold text-[#333333] mb-3">
                        満足度 98% の高評価！
                    </p>
                    <p className="text-[#666666]">
                        1,200名以上のメンバーが活躍中。<br />
                        あなたも今日から始めませんか？
                    </p>
                </div>
            </div>
        </section>
    )
}