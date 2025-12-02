import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { analyzeSkinConcern } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

const Advisor: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    skinType: '건성',
    concern: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!formData.concern) return;
    setLoading(true);
    const analysis = await analyzeSkinConcern(formData.concern, formData.age, formData.skinType);
    setResult(analysis);
    setLoading(false);
  };

  const reset = () => {
    setResult(null);
    setStep(1);
    setFormData({ name: '', age: '', skinType: '건성', concern: '' });
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-rose-100 rounded-full text-rose-800 mb-4">
            <Sparkles size={20} />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900 mb-6">AI Skin Advisor</h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            루미에르의 AI 피부 전문가가 당신의 피부 고민을 분석하고,<br/> 
            가장 적합한 맞춤형 스킨케어 루틴을 제안해드립니다.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-100">
          
          {loading ? (
            <div className="p-20 flex flex-col items-center justify-center text-center">
              <Loader2 size={48} className="text-rose-400 animate-spin mb-6" />
              <h3 className="font-serif text-2xl text-stone-800 mb-2">피부 분석 중...</h3>
              <p className="text-stone-500">고객님의 피부 데이터를 바탕으로 최적의 솔루션을 찾고 있습니다.</p>
            </div>
          ) : result ? (
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-center mb-8 border-b border-stone-100 pb-6">
                <h3 className="font-serif text-2xl text-stone-800">Your Personalized Routine</h3>
                <button 
                  onClick={reset}
                  className="text-sm text-stone-500 hover:text-rose-600 underline"
                >
                  다시 분석하기
                </button>
              </div>
              
              <div className="prose prose-stone prose-rose max-w-none">
                {/* Simple markdown rendering without a library for zero-dep simplicity in this example, 
                    but using a simple style container. In a real app, use react-markdown */}
                <div className="whitespace-pre-line leading-relaxed text-stone-700">
                   {result}
                </div>
              </div>

              <div className="mt-10 p-6 bg-stone-50 rounded-xl border border-stone-100 text-center">
                <p className="text-stone-600 mb-4 font-medium">이 솔루션에 맞는 제품을 확인해보세요.</p>
                <a href="#/shop" className="inline-block px-8 py-3 bg-stone-900 text-white rounded hover:bg-stone-800 transition-colors">
                  추천 제품 보러가기
                </a>
              </div>
            </div>
          ) : (
            <div className="p-8 md:p-12">
              {/* Form Steps */}
              <div className="max-w-lg mx-auto">
                <div className="mb-8">
                  <label className="block text-sm font-medium text-stone-700 mb-2">연령대</label>
                  <select 
                    className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-rose-200 focus:border-rose-300 outline-none bg-white transition-all"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  >
                    <option value="">선택해주세요</option>
                    <option value="10대">10대</option>
                    <option value="20대">20대</option>
                    <option value="30대">30대</option>
                    <option value="40대">40대</option>
                    <option value="50대 이상">50대 이상</option>
                  </select>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-stone-700 mb-2">피부 타입</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['건성', '지성', '복합성', '민감성'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFormData({...formData, skinType: type})}
                        className={`py-3 rounded-lg border text-sm font-medium transition-all ${
                          formData.skinType === type 
                            ? 'border-rose-400 bg-rose-50 text-rose-900' 
                            : 'border-stone-200 text-stone-500 hover:border-stone-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-stone-700 mb-2">현재 가장 큰 피부 고민은 무엇인가요?</label>
                  <textarea 
                    className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-rose-200 focus:border-rose-300 outline-none h-32 resize-none"
                    placeholder="예: 요즘 들어 피부가 너무 건조하고 눈가에 잔주름이 보여요. 가끔 트러블도 올라옵니다."
                    value={formData.concern}
                    onChange={(e) => setFormData({...formData, concern: e.target.value})}
                  ></textarea>
                </div>

                <button 
                  onClick={handleAnalyze}
                  disabled={!formData.concern || !formData.age}
                  className="w-full py-4 bg-stone-900 text-white font-medium rounded-lg hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  AI 분석 시작하기
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Advisor;