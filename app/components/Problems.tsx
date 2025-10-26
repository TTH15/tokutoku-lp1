export default function Problems() {
    const problems = [
        {
            emoji: '😰',
            title: '副業したいけど何から始めればいいか分からない',
            description: 'スキルも経験もない状態で、どうやって稼げばいいのか...'
        },
        {
            emoji: '⏰',
            title: '本業が忙しくて副業する時間がない',
            description: '時間がかかる副業は続けられる自信がない...'
        },
        {
            emoji: '💸',
            title: '初期投資が高くてリスクが怖い',
            description: '失敗したらお金が無駄になるのが不安...'
        },
        {
            emoji: '🤔',
            title: '一人で始めるのは不安',
            description: 'サポートがないと途中で挫折しそう...'
        }
    ]

    return (
        <section className="py-20 px-4 bg-white">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">
                        こんなお悩み、ありませんか？
                    </h2>
                    <p className="text-lg text-[#666666]">
                        副業を始めたいけれど、一歩踏み出せないあなたへ
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {problems.map((problem, index) => (
                        <div
                            key={index}
                            className="bg-[#F5F3F0] p-6 rounded-2xl hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-[#FFE4D6]"
                        >
                            <div className="text-5xl mb-4">{problem.emoji}</div>
                            <h3 className="text-lg font-bold text-[#333333] mb-2">
                                {problem.title}
                            </h3>
                            <p className="text-[#666666]">{problem.description}</p>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12 p-8 bg-[#FFE4D6] rounded-2xl max-w-3xl mx-auto">
                    <p className="text-xl font-bold text-[#333333] mb-2">
                        そんなあなたに最適なのが
                    </p>
                    <p className="text-3xl font-bold text-[#A2E1C3]">
                        得トクサロンです！
                    </p>
                </div>
            </div>
        </section>
    )
}