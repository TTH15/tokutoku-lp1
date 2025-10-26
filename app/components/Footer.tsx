export default function Footer() {
    return (
        <footer className="bg-[#333333] text-white py-12 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-[#A2E1C3] rounded-full flex items-center justify-center">
                                <span className="text-2xl">🍽️</span>
                            </div>
                            <h3 className="text-xl font-bold">得トクサロン</h3>
                        </div>
                        <p className="text-sm text-gray-400 mb-4">
                            美味しく食べて、楽しく稼ぐ。<br />
                            グルメSNS副業で新しい働き方を実現しましょう。
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-[#A2E1C3] transition-colors">
                                <span className="text-2xl">📷</span>
                            </a>
                            <a href="#" className="text-gray-400 hover:text-[#A2E1C3] transition-colors">
                                <span className="text-2xl">🐦</span>
                            </a>
                            <a href="#" className="text-gray-400 hover:text-[#A2E1C3] transition-colors">
                                <span className="text-2xl">📘</span>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">サロンについて</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>
                                <a href="#solution" className="hover:text-[#A2E1C3] transition-colors">
                                    サロン概要
                                </a>
                            </li>
                            <li>
                                <a href="#plans" className="hover:text-[#A2E1C3] transition-colors">
                                    料金プラン
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="hover:text-[#A2E1C3] transition-colors">
                                    よくある質問
                                </a>
                            </li>
                            <li>
                                <a href="#line" className="hover:text-[#A2E1C3] transition-colors">
                                    お問い合わせ
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">運営会社</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>株式会社トクトク・パートナーズ</li>
                            <li>代表取締役：山田 太郎</li>
                            <li>
                                <a href="#" className="hover:text-[#A2E1C3] transition-colors">
                                    特定商取引法に基づく表記
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-[#A2E1C3] transition-colors">
                                    プライバシーポリシー
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; 2025 得トクサロン / 株式会社トクトク・パートナーズ All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}