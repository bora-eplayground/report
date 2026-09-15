import React, { useState } from 'react';
import { 
  Wallet, TrendingUp, Target, ShieldAlert, Newspaper, 
  QrCode, LogIn, Users, FileText, MessageSquare, 
  ChevronRight, Award, Calendar, Plus, Heart, MessageCircle,
  GraduationCap, UserCircle, Sparkles, Download, Share2, X
} from 'lucide-react';
import { 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip 
} from 'recharts';

// ==================== 1. 공통 헤더 ====================
const Header = ({ currentScreen, setCurrentScreen, userRole }) => (
  <header className="bg-white border-b sticky top-0 z-40 border-stone-200">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <button onClick={() => setCurrentScreen('login')} className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-900">
            <Sparkles className="w-4 h-4 text-amber-400" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            MoneyMap
          </span>
        </button>
        
        <nav className="flex items-center gap-1">
          {userRole === 'teacher' && (
            <button 
              onClick={() => setCurrentScreen('teacherDashboard')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                currentScreen === 'teacherDashboard' ? 'bg-amber-100 text-slate-900' : 'text-slate-700'
              }`}
            >
              대시보드
            </button>
          )}
          {(userRole === 'student' || userRole === 'parent' || userRole === 'teacher') && (
            <button 
              onClick={() => setCurrentScreen('studentReport')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                currentScreen === 'studentReport' ? 'bg-amber-100 text-slate-900' : 'text-slate-700'
              }`}
            >
              {userRole === 'teacher' ? '학생 리포트' : '내 리포트'}
            </button>
          )}
          <button 
            onClick={() => setCurrentScreen('padlet')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              currentScreen === 'padlet' ? 'bg-amber-100 text-slate-900' : 'text-slate-700'
            }`}
          >
            게시판
          </button>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-xs px-2.5 py-1 rounded-full font-mono bg-stone-100 text-stone-600">
          {userRole === 'teacher' ? '👨‍🏫 교사' : userRole === 'student' ? '🎓 학생' : '👪 학부모'}
        </div>
        <button 
          onClick={() => { setCurrentScreen('login'); }}
          className="text-xs font-medium text-stone-500 hover:text-stone-800"
        >
          로그아웃
        </button>
      </div>
    </div>
  </header>
);

// ==================== 2. 로그인 화면 ====================
const LoginScreen = ({ setUserRole, setCurrentScreen }) => (
  <div className="min-h-screen relative overflow-hidden bg-amber-50/40">
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 bg-amber-300 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-15 bg-slate-800 blur-3xl" />
    </div>

    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg bg-slate-900">
            <Sparkles className="w-7 h-7 text-amber-400" strokeWidth={2.5} />
          </div>
          <div className="text-left">
            <div className="text-xs tracking-[0.3em] uppercase font-medium text-stone-500">
              Youth Economic Literacy
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              MoneyMap
            </h1>
          </div>
        </div>
        <p className="text-base max-w-md mx-auto leading-relaxed text-stone-700">
          우리 아이의 경제 이해력 성장 기록 <br/>
          <span className="text-sm text-stone-500">학습부터 대입 포트폴리오까지</span>
        </p>
      </div>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-stone-200">
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-1 text-slate-900">
              시작하기
            </h2>
            <p className="text-sm text-stone-500">
              역할에 맞는 방법으로 입장하세요
            </p>
          </div>

          <button 
            onClick={() => { setUserRole('teacher'); setCurrentScreen('teacherDashboard'); }}
            className="w-full mb-3 p-4 rounded-2xl border-2 border-stone-200 hover:border-amber-400 bg-white transition-all hover:shadow-md flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-stone-200">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold text-sm text-slate-900">구글로 로그인</div>
              <div className="text-xs text-stone-500">교사 · 학부모용</div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
          </button>

          <button 
            onClick={() => { setUserRole('student'); setCurrentScreen('studentReport'); }}
            className="w-full mb-3 p-4 rounded-2xl bg-slate-900 text-white transition-all hover:bg-slate-800 hover:shadow-md flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/10">
              <GraduationCap className="w-5 h-5 text-amber-400" strokeWidth={2.2} />
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold text-sm">학생 ID로 로그인</div>
              <div className="text-xs opacity-80">예: 김민준_20100312_K7M</div>
            </div>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button 
            onClick={() => { setUserRole('parent'); setCurrentScreen('studentReport'); }}
            className="w-full p-4 rounded-2xl border-2 border-stone-200 hover:border-amber-400 bg-white transition-all hover:shadow-md flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-100/60">
              <UserCircle className="w-5 h-5 text-slate-900" strokeWidth={2.2} />
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold text-sm text-slate-900">자녀 코드로 열람</div>
              <div className="text-xs text-stone-500">학부모 전용 (읽기 전용)</div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
          </button>

          <div className="mt-6 pt-5 border-t border-stone-200 text-center">
            <p className="text-xs text-stone-500">
              처음이신가요? <span className="font-semibold text-slate-900 cursor-pointer hover:underline">기관 코드로 가입하기</span>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-stone-500">
            ✦ 프로토타입 데모 · 어떤 버튼이든 클릭해서 둘러보세요 ✦
          </p>
        </div>
      </div>
    </div>
  </div>
);

// ==================== 3. 교사 대시보드 ====================
const TeacherDashboard = ({ currentScreen, setCurrentScreen, userRole, setSelectedStudent }) => {
  const students = [
    { name: '김민준', id: '20100312_K7M', progress: 78, lastActive: '오늘', activities: 14 },
    { name: '이서윤', id: '20100805_P2N', progress: 92, lastActive: '오늘', activities: 18 },
    { name: '박지호', id: '20110219_X4Q', progress: 65, lastActive: '어제', activities: 11 },
    { name: '최하은', id: '20100627_M9R', progress: 84, lastActive: '오늘', activities: 16 },
    { name: '정우진', id: '20111103_T3L', progress: 71, lastActive: '2일 전', activities: 13 },
    { name: '강서아', id: '20100918_B5K', progress: 88, lastActive: '오늘', activities: 17 },
  ];

  return (
    <div className="min-h-screen bg-amber-50/30">
      <Header currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} userRole={userRole} />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="text-xs tracking-[0.25em] uppercase font-semibold mb-2 text-amber-700">
            Teacher Dashboard
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2 text-slate-900">
            안녕하세요, <span className="text-amber-700">박선생</span>님
          </h1>
          <p className="text-stone-600">
            한빛경제교실 · 6학년 2반 · 총 24명
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: '학급 인원', value: '24', unit: '명', icon: Users },
            { label: '이번주 활동', value: '47', unit: '건', icon: Calendar },
            { label: '평균 이해력', value: '79', unit: '점', icon: Award },
            { label: '활성 게시판', value: '3', unit: '개', icon: MessageSquare },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-5 h-5 text-stone-400" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-900">
                  {stat.value}
                </span>
                <span className="text-sm text-stone-500">{stat.unit}</span>
              </div>
              <div className="text-xs mt-1 text-stone-500">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
              <div className="p-6 border-b border-stone-200 flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  학생 명단
                </h2>
                <button className="text-xs px-3 py-1.5 rounded-full font-medium bg-amber-100 text-slate-900 hover:bg-amber-200">
                  전체 보기 →
                </button>
              </div>
              <div className="divide-y divide-stone-100">
                {students.map((student, i) => (
                  <button 
                    key={i}
                    onClick={() => { setSelectedStudent(student); setCurrentScreen('studentReport'); }}
                    className="w-full p-4 flex items-center gap-4 hover:bg-amber-50/50 transition-colors text-left"
                  >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm bg-amber-100 text-slate-900">
                      {student.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-slate-900">
                          {student.name}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded font-mono bg-stone-100 text-stone-500">
                          {student.id}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-500">
                        <span>활동 {student.activities}회</span>
                        <span>·</span>
                        <span>최근: {student.lastActive}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-900">
                          {student.progress}
                        </div>
                        <div className="text-[10px] text-stone-400">점</div>
                      </div>
                      <div className="w-16 h-2 rounded-full overflow-hidden bg-stone-100">
                        <div 
                          className="h-full rounded-full bg-amber-500" 
                          style={{ width: `${student.progress}%` }} 
                        />
                      </div>
                      <ChevronRight className="w-4 h-4 text-stone-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl p-6 text-white bg-slate-900 shadow-md">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs tracking-wider uppercase opacity-70 mb-1">Quick Action</div>
                  <h3 className="text-lg font-bold">
                    활동 QR 발급
                  </h3>
                </div>
                <QrCode className="w-6 h-6 text-amber-400" />
              </div>
              <p className="text-sm opacity-80 mb-4 leading-relaxed">
                수업·활동 종료 후 QR을 발급하면 <br/>학생 스캔으로 자동 기록됩니다
              </p>
              <button className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 transition-colors">
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                새 활동 QR 만들기
              </button>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">
                  게시판
                </h3>
                <button 
                  onClick={() => setCurrentScreen('padlet')}
                  className="text-xs font-medium text-amber-700 hover:underline"
                >
                  바로가기 →
                </button>
              </div>
              <div className="space-y-2">
                {['이번주 경제 뉴스', '용돈 관리 사례 공유', '모의투자 후기'].map((title, i) => (
                  <div key={i} className="p-3 rounded-xl text-sm flex items-center justify-between bg-stone-50">
                    <span className="text-slate-800">{title}</span>
                    <span className="text-xs text-stone-400">
                      {[12, 8, 15][i]}개
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== 4. 학생 리포트 ====================
const StudentReport = ({ currentScreen, setCurrentScreen, userRole, selectedStudent }) => {
  const studentName = selectedStudent?.name || '김민준';
  const studentId = selectedStudent?.id || '20100312_K7M';

  const radarData = [
    { area: '자산관리', score: 85, fullMark: 100 },
    { area: '자산투자', score: 72, fullMark: 100 },
    { area: '자산설계', score: 68, fullMark: 100 },
    { area: '위험감지', score: 90, fullMark: 100 },
    { area: '경제시사', score: 75, fullMark: 100 },
  ];

  const growthData = [
    { month: '3월', score: 52 },
    { month: '5월', score: 61 },
    { month: '7월', score: 68 },
    { month: '9월', score: 74 },
    { month: '11월', score: 78 },
  ];

  const areas = [
    { name: '자산관리', desc: '용돈관리', icon: Wallet, score: 85, color: '#8B6914' },
    { name: '자산투자', desc: '모의투자', icon: TrendingUp, score: 72, color: '#5B7553' },
    { name: '자산설계', desc: '용돈설계', icon: Target, score: 68, color: '#7C5E3C' },
    { name: '위험감지', desc: '사기예방', icon: ShieldAlert, score: 90, color: '#A0522D' },
    { name: '경제시사', desc: '뉴스이해', icon: Newspaper, score: 75, color: '#4A5C6A' },
  ];

  const activities = [
    { date: '11.24', title: '용돈 가계부 작성 챌린지', area: '자산관리', score: '+3' },
    { date: '11.20', title: '모의주식 투자 시뮬레이션', area: '자산투자', score: '+5' },
    { date: '11.15', title: '피싱 사례 학습 퀴즈', area: '위험감지', score: '+4' },
    { date: '11.10', title: '경제 뉴스 토론', area: '경제시사', score: '+2' },
  ];

  return (
    <div className="min-h-screen bg-amber-50/30">
      <Header currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} userRole={userRole} />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs tracking-[0.25em] uppercase font-semibold mb-2 text-amber-700">
              Economic Literacy Report
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-2 text-slate-900">
              {studentName}<span className="text-2xl ml-2 text-stone-500 font-normal">의 경제 리포트</span>
            </h1>
            <div className="flex items-center gap-3 text-sm text-stone-500">
              <span className="font-mono">{studentName}_{studentId}</span>
              <span>·</span>
              <span>한빛경제교실</span>
              <span>·</span>
              <span>2025년 가을학기</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2.5 rounded-xl border-2 border-stone-200 text-sm font-medium flex items-center gap-2 text-slate-800 bg-white hover:bg-stone-50">
              <Share2 className="w-4 h-4" />
              학부모 공유
            </button>
            <button className="px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 bg-slate-900 text-white hover:bg-slate-800">
              <Download className="w-4 h-4" />
              포트폴리오 PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  경제 이해력 5대 영역
                </h2>
                <p className="text-xs mt-0.5 text-stone-500">
                  영역별 강·약점을 한눈에
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-amber-700">
                  78
                </div>
                <div className="text-xs text-stone-500">종합 점수</div>
              </div>
            </div>
            <div style={{ width: '100%', height: 320 }}>
              <ResponsiveContainer>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#E8DFD0" />
                  <PolarAngleAxis dataKey="area" tick={{ fill: '#2D3142', fontSize: 12, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#9B8B7E', fontSize: 10 }} />
                  <Radar name="점수" dataKey="score" stroke="#8B6914" fill="#D4A574" fillOpacity={0.5} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
            <h2 className="text-lg font-bold mb-1 text-slate-900">
              성장 추이
            </h2>
            <p className="text-xs mb-4 text-stone-500">최근 9개월 흐름</p>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8DFD0" />
                  <XAxis dataKey="month" tick={{ fill: '#9B8B7E', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#9B8B7E', fontSize: 11 }} domain={[40, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#8B6914" strokeWidth={3} 
                        dot={{ fill: '#D4A574', r: 5 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-3 rounded-xl bg-amber-50">
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-amber-700" />
                <span className="font-semibold text-slate-900">+26점 성장</span>
                <span className="text-xs text-stone-500">3월 대비</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {areas.map((area, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 bg-amber-50">
                <area.icon className="w-4.5 h-4.5" style={{ color: area.color }} strokeWidth={2.2} />
              </div>
              <div className="text-xs mb-0.5 text-stone-400">{area.desc}</div>
              <div className="font-bold text-sm mb-2 text-slate-900">{area.name}</div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-2xl font-bold" style={{ color: area.color }}>
                  {area.score}
                </span>
                <span className="text-xs text-stone-400">/100</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden bg-stone-100">
                <div 
                  className="h-full rounded-full" 
                  style={{ width: `${area.score}%`, background: area.color }} 
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                최근 학습 활동
              </h2>
              <button className="text-xs font-medium text-amber-700 hover:underline">
                전체 보기 →
              </button>
            </div>
            <div className="space-y-2">
              {activities.map((act, i) => (
                <div key={i} className="p-3 rounded-xl flex items-center gap-4 bg-stone-50 hover:bg-amber-50/50 transition-colors">
                  <div className="text-center min-w-[44px]">
                    <div className="text-xs font-bold text-amber-700">
                      {act.date.split('.')[0]}월
                    </div>
                    <div className="text-lg font-bold leading-tight text-slate-900">
                      {act.date.split('.')[1]}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm mb-0.5 text-slate-900">
                      {act.title}
                    </div>
                    <div className="text-xs px-2 py-0.5 rounded inline-block bg-white text-stone-500 border border-stone-200">
                      {act.area}
                    </div>
                  </div>
                  <div className="text-sm font-bold px-3 py-1 rounded-full bg-white text-amber-700 border border-stone-200">
                    {act.score}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <Award className="w-4 h-4 text-amber-700" />
              <h2 className="text-lg font-bold text-slate-900">
                학습 이력
              </h2>
            </div>
            <p className="text-xs mb-4 text-stone-500">
              대입 포트폴리오용 누적 기록
            </p>
            
            <div className="relative pl-5 space-y-4">
              <div className="absolute left-1.5 top-2 bottom-2 w-px bg-stone-200" />
              
              <div className="relative">
                <div className="absolute -left-5 top-1 w-3 h-3 rounded-full ring-4 ring-white bg-amber-500" />
                <div className="text-xs font-mono mb-1 text-stone-400">
                  2025.03 - 현재
                </div>
                <div className="font-semibold text-sm text-slate-900">
                  한빛경제교실
                </div>
                <div className="text-xs text-stone-500">
                  SEL-HB-001 · 활동 14건
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-5 top-1 w-3 h-3 rounded-full ring-4 ring-white bg-stone-300" />
                <div className="text-xs font-mono mb-1 text-stone-400">
                  2024.03 - 2024.12
                </div>
                <div className="font-semibold text-sm text-slate-900">
                  새싹금융교실
                </div>
                <div className="text-xs text-stone-500">
                  BSN-SS-007 · 활동 23건
                </div>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-stone-200">
              <div className="text-xs mb-1 text-stone-500">총 누적 활동</div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-slate-900">
                  37
                </span>
                <span className="text-sm text-stone-500">건</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== 5. 패들렛 게시판 ====================
const PadletBoard = ({ currentScreen, setCurrentScreen, userRole }) => {
  const posts = [
    { author: '이서윤', color: '#FFE5B4', content: '환율이 오르면 해외 직구가 비싸진다는 걸 알게 됐어요!', likes: 12, comments: 3 },
    { author: '김민준', color: '#FFD4A3', content: '용돈을 받자마자 1/3은 저축통장에 넣기로 했어요. 한달 해보고 후기 올릴게요.', likes: 8, comments: 5 },
    { author: '박지호', color: '#E8D5C4', content: '"공짜 기프티콘" 문자 받았는데 피싱이었어요. 학교에서 배운 거 도움됐음 ㅎㅎ', likes: 15, comments: 7 },
    { author: '최하은', color: '#FFEBCD', content: '모의투자에서 처음으로 +10% 찍었어요! 분산투자가 진짜 중요한 듯', likes: 20, comments: 4 },
    { author: '정우진', color: '#FFE5B4', content: '뉴스에서 본 금리인상이 우리 가족 대출이랑 연결된다는 걸 처음 알았어요', likes: 9, comments: 2 },
    { author: '강서아', color: '#FFD4A3', content: '엄마랑 같이 가계부 앱 써봤는데, 외식비가 제일 많더라구요. 충격...', likes: 11, comments: 6 },
  ];

  return (
    <div className="min-h-screen bg-amber-50/30">
      <Header currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} userRole={userRole} />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs tracking-[0.25em] uppercase font-semibold mb-2 text-amber-700">
              Class Board · 토론 게시판
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-2 text-slate-900">
              이번 주 경제 인사이트
            </h1>
            <p className="text-stone-600">
              이번 주 배운 경제 개념을 자유롭게 공유해보세요 · 6학년 2반
            </p>
          </div>
          {userRole === 'student' && (
            <button className="px-5 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg bg-amber-400 text-slate-900 hover:bg-amber-300 transition-colors">
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              내 의견 올리기
            </button>
          )}
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { name: '이번 주 경제 인사이트', active: true, count: 24 },
            { name: '용돈 관리 사례', active: false, count: 18 },
            { name: '모의투자 후기', active: false, count: 31 },
            { name: '+ 새 보드', active: false, isNew: true },
          ].map((tab, i) => (
            <button 
              key={i} 
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                tab.active ? 'shadow-md bg-slate-900 text-white' : 
                tab.isNew ? 'bg-transparent text-stone-400 border-2 border-dashed border-stone-300' :
                'bg-white text-slate-800 border border-stone-200 hover:bg-stone-50'
              }`}
            >
              {tab.name}
              {tab.count && (
                <span className="ml-2 text-xs opacity-70">{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post, i) => (
            <div 
              key={i} 
              className="rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
              style={{ 
                background: post.color,
                transform: `rotate(${(i % 3 - 1) * 0.8}deg)`,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-white/60 text-slate-900">
                  {post.author[0]}
                </div>
                <span className="text-xs font-semibold text-slate-900">
                  {post.author}
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-4 text-slate-900">
                {post.content}
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-black/10">
                <button className="flex items-center gap-1 text-xs font-medium text-slate-900">
                  <Heart className="w-3.5 h-3.5" />
                  {post.likes}
                </button>
                <button className="flex items-center gap-1 text-xs font-medium text-slate-900">
                  <MessageCircle className="w-3.5 h-3.5" />
                  {post.comments}
                </button>
              </div>
            </div>
          ))}

          {userRole === 'student' && (
            <div className="rounded-2xl p-5 border-2 border-dashed border-stone-300 flex flex-col items-center justify-center min-h-[180px] cursor-pointer hover:bg-white/50 transition-colors">
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2 bg-amber-100">
                <Plus className="w-5 h-5 text-amber-700" />
              </div>
              <span className="text-sm font-medium text-stone-500">
                새 의견 추가하기
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 p-5 rounded-2xl flex items-start gap-3 bg-amber-100/60 border-l-4 border-amber-500">
          <MessageSquare className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-700" />
          <div>
            <div className="font-semibold text-sm mb-0.5 text-slate-900">
              선생님의 한마디
            </div>
            <p className="text-sm text-stone-700">
              이번 주는 환율과 금리에 대해 배웠어요. 일상에서 발견한 경제 개념을 공유해보세요!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==================== 메인 App 컴포넌트 ====================
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [userRole, setUserRole] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <>
      {currentScreen === 'login' && (
        <LoginScreen setUserRole={setUserRole} setCurrentScreen={setCurrentScreen} />
      )}
      {currentScreen === 'teacherDashboard' && (
        <TeacherDashboard 
          currentScreen={currentScreen} 
          setCurrentScreen={setCurrentScreen} 
          userRole={userRole} 
          setSelectedStudent={setSelectedStudent} 
        />
      )}
      {currentScreen === 'studentReport' && (
        <StudentReport 
          currentScreen={currentScreen} 
          setCurrentScreen={setCurrentScreen} 
          userRole={userRole} 
          selectedStudent={selectedStudent} 
        />
      )}
      {currentScreen === 'padlet' && (
        <PadletBoard 
          currentScreen={currentScreen} 
          setCurrentScreen={setCurrentScreen} 
          userRole={userRole} 
        />
      )}
    </>
  );
}
