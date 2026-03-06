import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Phone, Camera, Globe, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({ text, className }: { text: string; className?: string }) => {
  return (
    <span className={cn("inline-block", className)}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="word-wrap mr-[0.3em]">
          <span className="word-inner split-word">
            {word}
          </span>
        </span>
      ))}
    </span>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Loader Timeline
    const loadTl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
        initAnimations();
      }
    });

    loadTl.to('.loader-bar', { width: '100%', duration: 1.5, ease: 'power2.inOut' })
          .to('.loader-text', { y: -50, opacity: 0, duration: 0.5 })
          .to('.loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' });

    const initAnimations = () => {
      // Hero Animations
      gsap.to('.hero-text span', { 
        y: 0, 
        duration: 1.5, 
        ease: 'power4.out',
        delay: 0.2
      });
      
      // Hero Parallax
      gsap.to('.hero-img', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-img',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Text Reveal on Scroll
      const splitWords = document.querySelectorAll('.split-word');
      splitWords.forEach(word => {
        gsap.to(word, {
          y: "0%",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: word,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        });
      });

      // Card Stack Animation
      const cards = gsap.utils.toArray<HTMLElement>('.card-item');
      cards.forEach((card, i) => {
        const nextCard = cards[i + 1];
        if (nextCard) {
          gsap.to(card.querySelector('.card-inner'), {
            scale: 0.9,
            opacity: 0.4, 
            ease: "none",
            scrollTrigger: {
              trigger: nextCard,
              start: "top bottom", 
              end: "top 10vh",    
              scrub: true
            }
          });
        }
      });

      // Footer Parallax Effect
      gsap.from('.footer-content', {
        y: 100,
        opacity: 0.5,
        scale: 0.9,
        scrollTrigger: {
          trigger: '.footer-sticky',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true
        }
      });
    };

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      {/* UTILS */}
      <div className="noise-overlay" />

      {/* PRELOADER */}
      <AnimatePresence>
        {isLoading && (
          <div className="loader fixed inset-0 bg-black z-[10000] flex justify-center items-center text-white">
            <div className="loader-text display text-[5vw] font-bold">RISE ON</div>
            <div className="loader-bar absolute bottom-0 left-0 h-1 bg-white w-0" />
          </div>
        )}
      </AnimatePresence>

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference text-white">
        <div className="display font-bold text-xl tracking-tighter">RISE ON</div>
        <div className="hidden lg:flex gap-6 text-[10px] uppercase tracking-widest font-semibold">
          <a href="#about" className="hover:text-gray-300 transition-colors">회사소개</a>
          <a href="#marketing" className="hover:text-gray-300 transition-colors">병원마케팅</a>
          <a href="#consulting" className="hover:text-gray-300 transition-colors">운영컨설팅</a>
          <a href="#global" className="hover:text-gray-300 transition-colors">외국인유치</a>
          <a href="#welfare" className="hover:text-gray-300 transition-colors">의료복지</a>
          <a href="#partnership" className="hover:text-gray-300 transition-colors">파트너십</a>
          <a href="#cases" className="hover:text-gray-300 transition-colors">성공사례</a>
        </div>
        <div className="lg:hidden">
          <Menu className="w-6 h-6" />
        </div>
      </nav>

      {/* WRAPPER */}
      <div className="wrapper" ref={wrapperRef}>
        
        {/* HERO */}
        <section className="h-screen relative flex items-center justify-center overflow-hidden">
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/482e7b6a-168c-4d0d-b35d-0e2ff4014577_3840w.webp" 
            className="absolute inset-0 w-full h-full object-cover brightness-75 hero-img" 
            alt="RISE ON Architecture"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 text-center text-white mix-blend-difference">
            <h1 className="display text-[12vw] leading-none hero-text overflow-hidden">
              <span className="block translate-y-full">RISE ON</span>
            </h1>
          </div>
        </section>

        {/* INTRO (ABOUT) */}
        <section id="about" className="py-32 px-6 md:px-20 grid md:grid-cols-2 gap-16 max-w-[1800px] mx-auto bg-[var(--c-bg)]">
          <div>
            <h2 className="display text-4xl md:text-5xl leading-tight font-bold">
              <SplitText text="병원의 가치를" /> <br />
              <span className="text-[var(--c-accent)]">
                <SplitText text="RISE ON하다." />
              </span>
            </h2>
            <div className="mt-12 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-px bg-black mt-3" />
                <div>
                  <h4 className="font-bold mb-2">핵심 가치</h4>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>• 신뢰 기반 의료 마케팅</li>
                    <li>• 데이터 기반 성장 전략</li>
                    <li>• 병원 맞춤 솔루션 제공</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-px bg-black mt-3" />
                <div>
                  <h4 className="font-bold mb-2">핵심 경쟁력</h4>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>• 병원 전문 마케팅 경험</li>
                    <li>• 의료 네트워크 기반 환자 유입</li>
                    <li>• 외국인 환자 유치 시스템</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="text-xl font-light leading-relaxed text-gray-700">
            <div className="mb-8">
              <h2 className="display text-3xl font-bold mb-4">RISE ON</h2>
              <p className="mb-4">
                RISE ON은 제도화된 신의료서비스모델과 새로운 플랫폼을 바탕으로 함께 한 단계 성숙시키기 위한 미래 비전 및 전략을 통해 상호(WIN-WIN)승자의 길로 유도하고자 합니다.
              </p>
              <p>
                향후 종합 MEDICAL WELFARE 산업의 선두주자로 나아가고 있는 MEDICAL SOLUTION으로 함께 밝은 미래를 제시하겠습니다.
              </p>
            </div>
            <div className="h-px w-full bg-black/10 my-8" />
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="display text-xs uppercase tracking-widest font-bold mb-2">Vision</h4>
                <p className="text-sm">제도화된 신메디컬모델 + 다양한 복지 플랫폼</p>
              </div>
              <div>
                <h4 className="display text-xs uppercase tracking-widest font-bold mb-2">Mission</h4>
                <p className="text-sm">상호(WIN-WIN) 승자의 길로 유도하는 메디컬 솔루션</p>
              </div>
            </div>
            <div className="flex gap-12 text-sm uppercase tracking-widest font-semibold">
              <div>대표자 전홍국</div>
              <div>Since 2019</div>
            </div>
          </div>
        </section>

        {/* CARD STACK SECTION */}
        <section id="marketing" className="stack-section">
          <div className="text-center mb-20 px-6">
            <div className="text-xs uppercase tracking-widest mb-4 opacity-50 font-semibold">OUR SOLUTIONS</div>
            <h2 className="display text-5xl md:text-7xl font-bold">의료 비즈니스 솔루션</h2>
          </div>

          <div className="stack-container">
            {projects.map((project, idx) => (
              <div key={idx} className="card-item" id={project.id}>
                <div className="card-inner">
                  <div className="card-content">
                    <div>
                      <div className="text-5xl display mb-2 text-[var(--c-bg)] opacity-30">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <h3 className="text-3xl font-bold display">{project.title}</h3>
                      <p className="text-sm mt-4 opacity-70 uppercase tracking-widest font-semibold">{project.subtitle}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="text-left uppercase tracking-widest text-xs border-b border-white/30 pb-2 w-max hover:text-white transition-colors font-semibold"
                    >
                      자세히 보기
                    </button>
                  </div>
                  <div className="card-img-wrap">
                    <img 
                      src={project.image} 
                      className="card-img" 
                      alt={project.title}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PARTNERSHIP & CASES */}
        <section id="partnership" className="py-40 bg-white text-center flex flex-col items-center justify-center relative z-10">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-20">
              <div className="text-left">
                <h4 className="display text-xs uppercase tracking-widest font-bold mb-6 text-gray-400">Partnership</h4>
                <h2 className="display text-4xl font-bold mb-8">의료 파트너 네트워크</h2>
                <div className="space-y-4">
                  {[
                    { dept: '안과', items: '백내장, 노안교정, 라식·라섹, 안구건조증' },
                    { dept: '건강검진 / 하지정맥류', items: '일반·VIP검진, 하지정맥류 시술·수술' },
                    { dept: '여성 / 갑상선 / 맘모톰', items: '하이푸·로봇수술, 질성형, 요실금' },
                    { dept: '성형외과', items: '기능코·눈매교정, 가슴성형, 보톡스·리프팅' },
                    { dept: '비뇨기과 / 교통사고', items: '전립선비대증, 남성수술, 교통사고 입원' }
                  ].map((p, i) => (
                    <div key={i} className="p-4 border border-black/10 rounded-xl hover:bg-black hover:text-white transition-all cursor-default group">
                      <div className="font-bold text-sm mb-1">{p.dept}</div>
                      <div className="text-xs opacity-60 group-hover:opacity-80">{p.items}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-left" id="cases">
                <h4 className="display text-xs uppercase tracking-widest font-bold mb-6 text-gray-400">Case Study</h4>
                <h2 className="display text-4xl font-bold mb-8">성공 사례</h2>
                <div className="space-y-6">
                  <div className="p-6 bg-gray-50 rounded-2xl">
                    <h5 className="font-bold mb-2">신규 환자 유입 200% 증가</h5>
                    <p className="text-sm text-gray-500">네이버 검색광고 및 SEO 최적화를 통한 성형외과 마케팅 성공 사례</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-2xl">
                    <h5 className="font-bold mb-2">병원 매출 구조 개선</h5>
                    <p className="text-sm text-gray-500">운영 컨설팅 및 상담 프로세스 개선을 통한 안과 매출 성장 사례</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[10001] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative bg-white text-black w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="h-64 relative">
                <img 
                  src={selectedProject.image} 
                  className="w-full h-full object-cover" 
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-10">
                <div className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2">{selectedProject.subtitle}</div>
                <h3 className="display text-4xl font-bold mb-6">{selectedProject.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8">{selectedProject.description}</p>
                
                <div className="space-y-4">
                  <h4 className="display text-xs uppercase tracking-widest font-bold text-black border-b border-black/10 pb-2">Key Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProject.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-[var(--c-accent)] rounded-full" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedProject(null)}
                  className="mt-12 w-full py-4 bg-black text-white display text-xs uppercase tracking-widest font-bold rounded-xl hover:bg-gray-800 transition-colors"
                >
                  닫기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="footer-sticky" ref={footerRef}>
        <div className="footer-content relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center">
          
          <div className="text-center w-full max-w-4xl">
            <a href="mailto:lozy21@nate.com" className="display text-[5vw] md:text-[6vw] font-bold leading-none hover:text-gray-400 transition-colors text-center">
              LOZY21@NATE.COM
            </a>
            <div className="mt-4 text-xl font-bold text-white tracking-widest">010-8975-0460</div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mt-20 w-full max-w-5xl text-gray-400 text-xs md:text-sm font-light tracking-wide text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-white uppercase tracking-widest mb-4 font-semibold">대표</h4>
              <p className="leading-relaxed">
                대표자 전홍국
              </p>
            </div>

            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-white uppercase tracking-widest mb-4 font-semibold">고객센터</h4>
              <div className="flex flex-col gap-2">
                <a href="tel:01089750460" className="hover:text-white transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4" /> 010-8975-0460
                </a>
                <a href="mailto:lozy21@nate.com" className="hover:text-white transition-colors flex items-center gap-2">
                  <Globe className="w-4 h-4" /> lozy21@nate.com
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 text-[10px] text-gray-700 uppercase tracking-widest font-semibold">
            © 2025 RISE ON. ALL RIGHTS RESERVED.
          </div>
        </div>

        <img 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp" 
          className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
          referrerPolicy="no-referrer"
          alt="Footer Background"
        />
      </footer>
    </>
  );
}

const projects = [
  {
    id: "marketing",
    title: "온·오프라인 마케팅",
    subtitle: "ON·OFFLINE MARKETING",
    description: "내원 경로의 60% 이상을 차지하는 온라인 마케팅부터 지역 기반 오프라인 전략까지, 병원 브랜드 노출과 신뢰도 향상을 위한 통합 솔루션을 제공합니다. 검색광고, 블로그, SNS, 유튜브 등 모든 채널에서 병원의 전문성을 강조합니다.",
    features: [
      "네이버 검색광고(파워링크) 및 브랜드 검색 최적화",
      "병원 전문 블로그 운영 및 키워드 상위 노출",
      "인스타그램 / 유튜브 영상 기획 및 채널 브랜딩",
      "인플루언서 연계 맞춤형 바이럴 마케팅",
      "보험 설계 및 청구 연계 마케팅 솔루션",
      "의료복지 검진권 제공 및 지역 소상공인 협력 네트워크",
      "기업 제휴를 통한 검진 고객 유입 및 시너지 창출"
    ],
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0dccab47-16b0-4716-9e1a-b97f124e3031_1600w.webp"
  },
  {
    id: "consulting",
    title: "병원 운영 컨설팅",
    subtitle: "MEDICAL CONSULTING",
    description: "타 의료기관의 홍보 사례 리서치와 데이터 분석을 통해 병원의 문제점을 진단하고 최적의 솔루션을 제안합니다. 특히 병원 전문 헤드헌팅 서비스를 통해 우수한 의료진과 핵심 인재를 확보하여 병원의 경쟁력을 높입니다.",
    features: [
      "데이터 기반 마케팅 분석 및 문제점 진단 보고서",
      "병원 패키지 서비스 제안 및 브랜드 아이덴티티 구축",
      "헤드헌팅: 방대하고 우수한 인재풀 확보 및 엄격한 검증",
      "채용 프로세스: 의뢰 → 리서치 → 심사/검증 → 면접 → 사후관리",
      "상담 성공률 향상을 위한 프로세스 개선 및 직원 교육",
      "MSO(경영지원회사) 설립을 통한 경영 효율화 지원"
    ],
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/952269bf-60f5-48dc-afce-13953bead1eb_1600w.webp"
  },
  {
    id: "global",
    title: "외국인 환자 유치",
    subtitle: "GLOBAL MEDICAL",
    description: "글로벌 의료 시장의 수요를 파악하여 외국인 환자가 안심하고 방문할 수 있는 원스톱 시스템을 구축합니다. 마케팅부터 입국, 진료, 관광, 사후 관리까지 체계적인 글로벌 컨시어지 서비스를 제공합니다.",
    features: [
      "해외 SNS(틱톡, 트위터 등) 및 언론 보도 마케팅",
      "글로벌 플랫폼 연계 홍보 및 쿠폰 제작 지원",
      "전문 의료통역 코디네이터 및 상담 지원 서비스",
      "전문 통역안내사 담당 배정 및 병원/관광 동행",
      "프리미엄 차량 이동 서비스 및 맞춤형 투어 지원",
      "제휴 숙박 예약 지원 및 원스톱 컨시어지 서비스"
    ],
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aa5ed4de-1a7e-4bb7-b0ea-1a4c511663df_1600w.webp"
  },
  {
    id: "welfare",
    title: "헬스케어 시스템",
    subtitle: "HEALTHCARE SYSTEM",
    description: "1:1 전담 CS팀을 통한 환자 케어와 지속 가능한 사후 관리 시스템을 구축합니다. 병원과 기업, 환자를 잇는 유기적인 네트워크를 통해 최상의 의료 서비스를 제공하며 환자의 불편을 최소화합니다.",
    features: [
      "1:1 전담 CS팀 운영 및 VIP 환자 케어 서비스",
      "이동수단 지원 및 시술에 따른 숙소 지원(불편함 해소)",
      "환자 전담 보험 보상 및 변호인단 법률 서비스 구축",
      "단기성이 아닌 장기적인 체계적 사후관리 시스템",
      "원장님이 직접 검진하는 여성/남성 VIP 무료검진",
      "자사 CS팀 직접 응대를 통한 환자 만족도 극대화"
    ],
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp"
  },
  {
    id: "legal",
    title: "병원 법률 & 세무",
    subtitle: "LEGAL & TAX SOLUTION",
    description: "보험 전문 변호사와 손해사정사가 함께하는 법무법인 제휴를 통해 병원의 법적 리스크를 관리합니다. 또한 MSO 및 사내근로복지기금 설립을 통해 병원의 소득세 및 법인세 절세 솔루션을 제공합니다.",
    features: [
      "보험 전문 변호사(KBS, SBS 출연) 법률 자문 서비스",
      "실손 의료비 부지급 관련 민원 대응 및 교육 지원",
      "MSO 설립: 개인소득세(최고 45%) 대비 법인세(최소 9%) 절세",
      "사내근로복지기금: 출연금 전액 비용 인정 및 비과세 혜택",
      "CSO(영업대행) 설립을 통한 비용 절감 및 수익 구조 개선",
      "제약 도매 설립 컨설팅 및 약품 비용 절감 솔루션"
    ],
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1c6b6980-54e4-4d8c-9ff6-e09b844d7b01_3840w.webp"
  }
];
