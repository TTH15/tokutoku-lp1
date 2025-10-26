export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-[#A2E1C3] rounded-full flex items-center justify-center">
                            <span className="text-2xl">🍽️</span>
                        </div>
                        <span className="text-xl font-bold text-[#333333]">得トクサロン</span>
                    </div>

                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#solution" className="text-[#666666] hover:text-[#A2E1C3] transition-colors">
                            サロン概要
                        </a>
                        <a href="#plans" className="text-[#666666] hover:text-[#A2E1C3] transition-colors">
                            料金プラン
                        </a>
                        <a href="#faq" className="text-[#666666] hover:text-[#A2E1C3] transition-colors">
                            よくある質問
                        </a>
                        <a
                            href="#line"
                            className="bg-[#A2E1C3] text-white px-6 py-2 rounded-full font-bold hover:bg-[#8DD1AD] transition-colors"
                        >
                            無料相談
                        </a>
                    </nav>

                    <button className="md:hidden text-[#333333]">
                        <span className="text-2xl">☰</span>
                    </button>
                </div>
            </div>
        </header>
    )
}
