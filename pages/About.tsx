import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Header Image */}
      <div className="relative w-full h-[50vh] mb-20 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1556228578-8d894b2964e5?q=80&w=2574&auto=format&fit=crop" 
          alt="Laboratory" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="font-serif text-5xl md:text-6xl text-white tracking-widest">OUR STORY</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-20">
          <span className="text-rose-500 font-bold tracking-widest text-sm uppercase mb-4 block">Since 2024</span>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-8 leading-tight">
            "피부는 당신의 삶을 비추는 거울입니다.<br/>
            우리는 그 거울을 가장 맑게 닦습니다."
          </h2>
          <p className="text-stone-600 leading-loose text-lg font-light">
            루미에르(Lumière)는 '빛'이라는 뜻의 프랑스어입니다. 
            우리는 모든 사람이 본연의 아름다운 빛을 가지고 있다고 믿습니다. 
            도시의 공해, 스트레스, 시간의 흐름 속에서 잃어버린 그 빛을 되찾아주는 것, 
            그것이 루미에르가 존재하는 이유입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1532413992378-f169ac26fff0?q=80&w=2000&auto=format&fit=crop" 
              alt="Ingredients" 
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h3 className="font-serif text-2xl text-stone-900 mb-4">Clean & Pure Ingredients</h3>
            <p className="text-stone-600 leading-relaxed mb-6">
              우리는 타협하지 않습니다. 전 세계 청정 지역에서 찾아낸 최상급 원료만을 고집합니다. 
              유해 성분을 철저히 배제하고, 피부에 꼭 필요한 유효 성분만을 고농축으로 담아냈습니다.
              루미에르의 모든 제품은 피부 자극 테스트를 완료했으며, 민감한 피부도 안심하고 사용할 수 있습니다.
            </p>
            <ul className="space-y-2 text-stone-800 font-medium">
              <li className="flex items-center gap-2">✓ 파라벤 무첨가</li>
              <li className="flex items-center gap-2">✓ 동물 실험 반대 (Cruelty-Free)</li>
              <li className="flex items-center gap-2">✓ 친환경 패키징</li>
            </ul>
          </div>
        </div>

        <div className="bg-stone-100 p-12 text-center rounded-2xl">
           <h3 className="font-serif text-2xl text-stone-900 mb-6">AI Technology Meets Nature</h3>
           <p className="text-stone-600 leading-relaxed max-w-2xl mx-auto">
             루미에르는 전통적인 식물학 지식에 최신 AI 기술을 접목했습니다. 
             우리의 <span className="text-rose-600 font-medium">AI Skin Advisor</span>는 
             수만 건의 피부 데이터를 학습하여 당신에게 딱 맞는 솔루션을 제공합니다. 
             단순히 화장품을 파는 것을 넘어, 당신의 피부 주치의가 되고자 합니다.
           </p>
        </div>
      </div>
    </div>
  );
};

export default About;