export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 bg-gradient-to-b from-[#EDEAE6] to-[#F5F3F0]">
            <div className="container mx-auto max-w-6xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-block bg-[#FFE4D6] text-[#333333] px-4 py-2 rounded-full text-sm font-semibold">
                            💰 副業初心者でも安心スタート
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#333333] leading-tight">
                            お金を払って食べる<br />
                            時代は終わり。<br />
                            <span className="text-[#A2E1C3]">食べて稼ごう</span>
                        </h1>

                        <p className="text-lg md:text-xl text-[#666666] leading-relaxed">
                            グルメSNSを活用して、美味しいご飯を無料で楽しみながら収入を得る。<br />
                            新しい副業のカタチ、始めませんか？
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a
                                href="#line"
                                className="bg-[#A2E1C3] text-[#333333] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#8DD1AD] transition-all duration-300 shadow-lg hover:shadow-xl text-center"
                            >
                                無料で詳細を見る 📱
                            </a>
                            <a
                                href="#plans"
                                className="bg-white text-[#333333] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFE4D6] transition-all duration-300 shadow-md hover:shadow-lg text-center border-2 border-[#FFE4D6]"
                            >
                                料金プランを見る
                            </a>
                        </div>

                        <div className="flex items-center space-x-8 pt-6">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#A2E1C3]">1,200+</div>
                                <div className="text-sm text-[#666666]">サロンメンバー</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#A2E1C3]">98%</div>
                                <div className="text-sm text-[#666666]">満足度</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-[#A2E1C3]">月10万+</div>
                                <div className="text-sm text-[#666666]">平均収益</div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="aspect-square bg-gradient-to-br from-[#A2E1C3] to-[#FFE4D6] rounded-3xl shadow-2xl flex items-center justify-center">
                            <div className="text-center space-y-4 p-8">
                                <div className="text-8xl">🍜</div>
                                <p className="text-xl font-semibold text-[#333333]">
                                    美味しく食べて<br />収入GET！
                                </p>
                            </div>
                        </div>

                        {/* 装飾的な要素 */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#FFE4D6] rounded-full opacity-60 animate-pulse"></div>
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#A2E1C3] rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
                    </div>
                </div>
            </div>
        </section>
    )
}