'use client'

import { useState } from 'react'

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const faqs = [
        {
            question: '本当に初心者でも稼げますか？',
            answer: 'はい、大丈夫です！サロンメンバーの約70%が副業未経験からスタートしています。基礎から丁寧に教えますので、SNSの使い方がわからない方でも安心して始められます。'
        },
        {
            question: 'どのくらいの時間が必要ですか？',
            answer: '1日30分〜1時間程度から始められます。食事の時間を活用できるので、忙しい方でも無理なく続けられます。慣れてくれば、より効率的に活動できるようになります。'
        },
        {
            question: 'スマホだけで大丈夫ですか？',
            answer: 'はい、スマホ1台あれば十分です。特別な機材は必要ありません。カメラの使い方や編集アプリの使い方もサロン内でレクチャーしています。'
        },
        {
            question: '本当に無料で食事ができるのですか？',
            answer: '提携している飲食店から案件を紹介しますので、条件を満たせば食事代は無料になります。さらに謝礼として報酬をいただける場合もあります。'
        },
        {
            question: '顔出しは必須ですか？',
            answer: 'いいえ、必須ではありません。料理の写真だけで活動している方も多くいらっしゃいます。ただし、顔出しした方が信頼性が高まり、フォロワーが増えやすい傾向にあります。'
        },
        {
            question: '退会はいつでもできますか？',
            answer: 'はい、いつでも退会可能です。違約金などは一切かかりません。ただし、入会費の返金はできませんので、ご了承ください。'
        },
        {
            question: 'プラン変更はできますか？',
            answer: 'はい、いつでも可能です。Lightから始めて、慣れてきたらStandardやPremiumにアップグレードする方も多くいらっしゃいます。公式LINEからお気軽にご相談ください。'
        },
        {
            question: '確定申告は必要ですか？',
            answer: '副業収入が年間20万円を超える場合は確定申告が必要です。サロンでは税務に関する基礎知識もお伝えしていますので、ご安心ください。'
        }
    ]

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section id="faq" className="py-20 px-4 bg-white">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#333333] mb-4">
                        よくある質問
                    </h2>
                    <p className="text-lg text-[#666666]">
                        入会前の疑問にお答えします
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-[#F5F3F0] rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full text-left p-6 flex items-center justify-between hover:bg-[#EDEAE6] transition-colors duration-200"
                            >
                                <span className="font-bold text-[#333333] pr-4">
                                    Q. {faq.question}
                                </span>
                                <span className={`flex-shrink-0 text-2xl text-[#A2E1C3] transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                                    }`}>
                                    ▼
                                </span>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'
                                    }`}
                            >
                                <div className="p-6 pt-0 text-[#666666] leading-relaxed">
                                    A. {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center bg-[#A2E1C3] p-8 rounded-2xl">
                    <p className="text-xl font-bold text-white mb-3">
                        その他のご質問は公式LINEへ
                    </p>
                    <p className="text-white mb-6">
                        お気軽にお問い合わせください。専任スタッフが丁寧にお答えします。
                    </p>
                    <a
                        href="#line"
                        className="inline-block bg-white text-[#333333] px-8 py-3 rounded-full font-bold hover:bg-[#F5F3F0] transition-all duration-300 shadow-lg"
                    >
                        LINEで質問する
                    </a>
                </div>
            </div>
        </section>
    )
}