
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import { AICounselor } from './components/AICounselor';
import { getSermonSummary } from './services/geminiService';
import { BookOpen, CloudSun, Globe, Heart, Quote, Users, PlayCircle, Calendar, Sparkles, MapPin, X, ExternalLink, Youtube, Loader2, Music } from 'lucide-react';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Summary Modal Component
const SummaryModal = ({ summary, isOpen, onClose, isLoading }: { summary: string | null, isOpen: boolean, onClose: () => void, isLoading: boolean }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6" />
            <h3 className="font-bold text-lg">AI 찬양과 말씀 요약</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500">
              <Loader2 className="w-10 h-10 animate-spin text-blue-600 mb-4" />
              <p className="animate-pulse">AI가 은혜를 정리하고 있습니다...</p>
            </div>
          ) : (
            <div className="prose prose-slate max-w-none">
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-lg">
                {summary}
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-400">※ 이 요약은 AI 기술을 통해 생성되었습니다.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Video Modal Component
const VideoModal = ({ videoId, isOpen, onClose }: { videoId: string | null, isOpen: boolean, onClose: () => void }) => {
  if (!isOpen || !videoId) return null;

  const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          aria-label="Close video"
        >
          <X className="w-6 h-6" />
        </button>
        <iframe
          className="w-full h-full"
          src={videoUrl}
          title="Praise and Sermon Player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

const VisionGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
    {[
      { icon: BookOpen, title: "말씀과 성령", desc: "하나님의 말씀의 풍성한 역사와 성령의 왕성한 은혜의 역사가 가득한 교회" },
      { icon: CloudSun, title: "치유와 회복", desc: "삶의 상처가 치유되고 영혼이 회복되는 살아있는 은혜가 가득한 교회" },
      { icon: Globe, title: "전도와 선교", desc: "땅끝까지 복음을 전하는 전도와 선교의 열정적인 비전을 품은 교회" },
      { icon: Heart, title: "사랑과 나눔", desc: "하나님의 사랑을 깊이 체험하고 성도 간에 뜨겁게 사랑하는 공동체" },
    ].map((vision, idx) => (
      <div key={idx} className="flex flex-col items-center text-center group">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
          <vision.icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-3">{vision.title}</h3>
        <p className="text-slate-600 leading-relaxed text-sm">{vision.desc}</p>
      </div>
    ))}
  </div>
);

const Home = () => {
  return (
    <div className="flex flex-col animate-in fade-in duration-700">
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920" 
            alt="Earth from Space with Stars" 
            className="w-full h-full object-cover brightness-[0.6]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-slate-900/70" />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h2 className="text-xl md:text-2xl font-medium mb-4">하나님의 사랑이 가득한</h2>
          <h1 className="text-4xl md:text-7xl font-bold mb-8 tracking-tight">예수사랑교회</h1>
          <p className="text-lg md:text-xl font-light opacity-90 leading-relaxed mb-10">
            "하나님의 말씀과 성령의 은혜가 충만한 교회,<br className="hidden md:block" /> 
            치유와 회복의 역사가 일어나는 공동체로 여러분을 초대합니다."
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/worship" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg">예배 시간 안내</Link>
            <Link to="/counseling" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-3 rounded-full font-semibold transition-all">온라인 기도 상담</Link>
          </div>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">환영합니다</h2>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed mb-12">
            예수사랑교회는 하나님의 말씀을 사모하고, 성령의 임재 안에서 뜨겁게 예배하는 공동체입니다. 
            우리와 함께 믿음의 여정을 걸어가며 삶의 참된 평안과 회복을 경험하시길 바랍니다.
          </p>
          <VisionGrid />
        </div>
      </section>
    </div>
  );
};

const WorshipPage = () => (
  <div className="py-24 max-w-5xl mx-auto px-4 animate-in fade-in duration-500">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">예배 및 모임 안내</h2>
      <p className="text-slate-600">성령의 은혜가 가득한 예배의 자리로 여러분을 초대합니다.</p>
    </div>
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            <th className="px-8 py-6 text-sm font-bold text-slate-500 uppercase tracking-wider">예배 및 모임</th>
            <th className="px-8 py-6 text-sm font-bold text-slate-500 uppercase tracking-wider">시간</th>
            <th className="px-8 py-6 text-sm font-bold text-slate-500 uppercase tracking-wider">장소</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {[
            { name: "주일 1부 예배", time: "오전 10:50", place: "본당 (3층)" },
            { name: "주일 2부 예배", time: "오후 13:50", place: "본당 (3층)" },
            { name: "수요 예배", time: "오후 19:50", place: "본당 (3층)" },
            { name: "금요 성령 치유 집회", time: "오후 19:50", place: "본당 (3층)" },
            { name: "새벽 기도회 (화~금)", time: "오전 04:50", place: "본당 (3층)" },
          ].map((item, idx) => (
            <tr key={idx} className="hover:bg-slate-50 transition-colors">
              <td className="px-8 py-6 font-bold text-slate-800">{item.name}</td>
              <td className="px-8 py-6 text-slate-600">{item.time}</td>
              <td className="px-8 py-6 text-slate-600 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                {item.place}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const PraiseSermonPage = () => {
  const youtubeUrl = "https://www.youtube.com/@%EC%98%88%EC%88%98%EC%82%AC%EB%9E%91%EA%B5%90%ED%9A%8C-z5i";

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 animate-in fade-in duration-500">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">찬양과 말씀</h2>
        <p className="text-slate-600">예수사랑교회의 은혜로운 예배와 찬양 영상을 만나보세요.</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <a 
          href={youtubeUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative block aspect-video rounded-3xl overflow-hidden shadow-2xl hover:shadow-green-200 transition-all duration-500"
        >
          {/* Background Image: Changed to a beautiful green meadow with sheep */}
          <img 
            src="https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&q=80&w=1200" 
            alt="Beautiful green meadow with sheep" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.8] group-hover:brightness-[0.6]"
          />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white text-center">
            <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
              <Youtube className="w-12 h-12 text-white" fill="white" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight drop-shadow-md">공식 유튜브 채널</h3>
            <p className="text-lg md:text-xl font-light opacity-90 max-w-lg mb-8 drop-shadow-sm">
              언제 어디서나 함께하는 말씀의 은혜,<br/>
              예수사랑교회 유튜브에서 실시간 예배와 지난 설교를 확인하세요.
            </p>
            <div className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md px-8 py-3 rounded-full border border-white/40 font-bold transition-all shadow-sm">
              <span>유튜브 채널 바로가기</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>
        </a>

        {/* Info Box */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <PlayCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">실시간 예배</h4>
              <p className="text-sm text-slate-500">수요일 오후 20시, 금요일 오후 20시, 주일 오전 11시, 실시간 스트리밍으로 함께 예배합니다.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">설교 다시보기</h4>
              <p className="text-sm text-slate-500">지난 주일 말씀과 특별 집회 영상을 언제든 보실 수 있습니다.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
              <Music className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">은혜로운 찬양</h4>
              <p className="text-sm text-slate-500">찬양팀의 뜨거운 고백이 담긴 영상을 공유합니다.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VisionPage = () => (
  <div className="py-24 max-w-7xl mx-auto px-4 animate-in fade-in duration-500">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">선교와 비전</h2>
      <p className="text-slate-600 max-w-2xl mx-auto">예수사랑교회가 품고 있는 하나님 나라의 소망과 열정을 소개합니다.</p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
      <img src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl" alt="Vision" />
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-bold text-blue-600 mb-4">말씀과 성령의 역사</h3>
          <p className="text-slate-600 leading-relaxed">매 주일 선포되는 생명력 있는 말씀을 통해 영혼이 깨어나고, 성령의 강력한 임재 안에서 삶의 변화가 일어나는 것을 목적으로 합니다.</p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-blue-600 mb-4">치유와 회복의 공동체</h3>
          <p className="text-slate-600 leading-relaxed">상처 입은 영혼들이 주님의 사랑 안에서 치유되고, 무너진 가정과 관계가 말씀으로 회복되는 은혜의 현장을 지향합니다.</p>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-blue-600 mb-4">열방을 향한 선교</h3>
          <p className="text-slate-600 leading-relaxed">지역 사회를 섬기는 전도부터, 땅끝까지 복음을 전하는 해외 선교까지 주님의 지상명령을 수행하는 데 전심을 다합니다.</p>
        </div>
      </div>
    </div>
  </div>
);

const CounselingPage = () => (
  <div className="py-24 max-w-7xl mx-auto px-4 animate-in fade-in duration-500">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-xs font-bold mb-6">
          <Sparkles className="w-3 h-3" />
          <span>AI 영성 상담</span>
        </div>
        <h2 className="text-5xl font-bold text-slate-900 mb-8 leading-tight">
          당신의 마음을 <br /> 들어드립니다.
        </h2>
        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
          예수사랑교회는 온라인을 통해서도 여러분과 함께하고자 합니다. 
          말하기 힘든 고민, 기도가 필요한 순간, 성경에 대해 궁금한 점이 있다면 
          'AI 멘토'와 편안하게 대화해보세요.
        </p>
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <Quote className="w-10 h-10 text-indigo-100 mb-4" />
          <p className="text-xl text-slate-700 font-medium italic mb-2">"수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라"</p>
          <span className="text-slate-500 text-sm">- 마태복음 11:28</span>
        </div>
      </div>
      <div className="shadow-2xl rounded-3xl overflow-hidden">
        <AICounselor />
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col selection:bg-blue-100 selection:text-blue-800">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/worship" element={<WorshipPage />} />
            <Route path="/praise-sermon" element={<PraiseSermonPage />} />
            <Route path="/vision" element={<VisionPage />} />
            <Route path="/counseling" element={<CounselingPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
