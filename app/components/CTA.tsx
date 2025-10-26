export default function CTA() {
    return (
        <section className="py-20 px-4 bg-gradient-to-br from-[#A2E1C3] to-[#FFE4D6]">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center space-y-8">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-[#333333] mb-4">
                            今すぐ始めよう！
                        </h2>
                        <p className="text-xl text-[#333333] mb-2">
                            美味しく食べて、楽しく稼ぐ
                        </p>
                        <p className="text-lg text-[#666666]">
                            新しい副業のカタチ、得トクサロンへようこそ
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-2xl mx-auto">
                        <div className="space-y-6">
                            <div className="flex items-center justify-center space-x-4">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-[#A2E1C3] rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-3xl">1️⃣</span>
                                    </div>
                                    <p className="text-sm text-[#666666]">LINE登録</p>
                                </div>
                                <span className="text-2xl text-[#A2E1C3]">→</span>
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-[#A2E1C3] rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-3xl">2️⃣</span>
                                    </div>
                                    <p className="text-sm text-[#666666]">相談・質問</p>
                                </div>
                                <span className="text-2xl text-[#A2E1C3]">→</span>
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-[#A2E1C3] rounded-full flex items-center justify-center mx-auto mb-2">
                                        <span className="text-3xl">3️⃣</span>
                                    </div>
                                    <p className="text-sm text-[#666666]">入会</p>
                                </div>
                            </div>

                            <div className="border-t-2 border-[#F5F3F0] pt-6">
                                <p className="text-lg font-bold text-[#333333] mb-4">
                                    まずは公式LINEで無料相談
                                </p>
                                <p className="text-sm text-[#666666] mb-6">
                                    入会前のご質問や不安なことなど、<br />
                                    お気軽にご相談ください。強引な勧誘は一切ありません。
                                </p>
                            </div>

                            <a
                                href="#line"
                                className="block w-full bg-[#A2E1C3] text-white py-5 rounded-full font-bold text-xl hover:bg-[#8DD1AD] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                            >
                                <span className="text-3xl">📱</span>
                                <span>公式LINEで無料相談する</span>
                            </a>

                            <p className="text-xs text-[#999999]">
                                ※ LINEアプリが開きます<br />
                                ※ 24時間以内に返信いたします
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-sm text-[#333333]">
                        <div className="flex items-center space-x-2">
                            <span className="text-2xl">✓</span>
                            <span>入会金12万円〜</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-2xl">✓</span>
                            <span>月額0円〜</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-2xl">✓</span>
                            <span>初心者大歓迎</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-2xl">✓</span>
                            <span>いつでも退会OK</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}