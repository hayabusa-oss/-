/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'cebu_trip_2027_v3';
const ROOM_STORAGE_KEY = 'cebu_trip_2027_room_code';

const defaultData = {
  simpleFields: {
    'hero-title': '🌴 설레는 여행 계획표&nbsp;',
    'hero-dates': '2027년 1월 5일(화) 저녁 ~ 1월 10일(일) 아침 (4박 6일)',
    'hero-couple': '나 ❤️ 여자친구',
    'hero-theme': '휴양 반 액티비티 반 & 인생샷 투어',
    'flight-out-code': '진에어 LJ001',
    'flight-out-dep': '20:30',
    'flight-out-arr': '00:10 (+1일)',
    'flight-in-code': '진에어 LJ002',
    'flight-in-dep': '01:20',
    'flight-in-arr': '06:50',
    'hotel1-name': '리조트 / 숙소 1',
    'hotel1-date': '체크인 ~ 체크아웃',
    'hotel2-name': '호텔 / 숙소 2',
    'hotel2-date': '체크인 ~ 체크아웃',
    'info-sim': '이심(eSIM) 무제한',
    'info-insurance': '공항 픽업 예약 / 보험 완료'
  },
  bucket: {
    food: [
      { text: '현지 맛집 & 바베큐 레촌 맛보기', checked: false },
      { text: '시원한 망고 쉐이크 & 할로할로 먹기', checked: false },
      { text: '분위기 좋은 오션뷰 레스토랑 디너', checked: false }
    ],
    activity: [
      { text: '호핑투어 & 스노클링 (거북이/정어리떼)', checked: false },
      { text: '선셋 요트 투어 & 커플 인생샷 남기기', checked: false },
      { text: '1일 1스파 마사지 받기', checked: false }
    ],
    shopping: [
      { text: '건망고 (7D / 세부망고) 쟁여오기', checked: false },
      { text: '조비스 바나나칩 대량 구매', checked: false },
      { text: '코코넛 오일 & 노니 비누 선물용 구입', checked: false }
    ]
  },
  days: [
    {
      day: 1,
      date: '1월 5일 (화)',
      emoji: '🛫',
      theme: '설레는 여행으로 출발!',
      items: [
        { time: '저녁', place: '공항 도착', memo: '출국 수속, 환전 수령, 면세점 쇼핑', cost: '' },
        { time: '밤', place: '비행기 탑승', memo: '목적지로 출발!', cost: '' },
        { time: '심야', place: '현지 공항 도착', memo: '입국 심사, 픽업 차량 탑승', cost: '' }
      ]
    },
    {
      day: 2,
      date: '1월 6일 (수)',
      emoji: '🌊',
      theme: '여유로운 리조트 휴양 & 첫날 탐방',
      items: [
        { time: '새벽', place: '숙소 체크인', memo: '짐 풀고 꿀잠 휴식', cost: '' },
        { time: '오전', place: '조식 및 수영장', memo: '리조트 조식 먹고 사진 찍기', cost: '' },
        { time: '점심', place: '[식당 이름 입력]', memo: '현지 맛집 탐방', cost: '' },
        { time: '오후', place: '[일정 입력]', memo: '환전 및 주변 산책', cost: '' },
        { time: '저녁', place: '[식당 이름 입력]', memo: '선셋 보면서 로맨틱 저녁 식사', cost: '' },
        { time: '밤', place: '[마사지 샵 입력]', memo: '여행 피로 푸는 마사지', cost: '' }
      ]
    },
    {
      day: 3,
      date: '1월 7일 (목)',
      emoji: '🐠',
      theme: '핵심 액티비티 데이',
      items: [
        { time: '오전', place: '[투어/액티비티 입력]', memo: '주요 관광 및 액티비티', cost: '' },
        { time: '점심', place: '[식당 이름 입력]', memo: '투어 중 현지식', cost: '' },
        { time: '오후', place: '숙소 복귀 및 휴식', memo: '샤워 후 여유로운 오후 시간', cost: '' },
        { time: '저녁', place: '[식당 이름 입력]', memo: '맛있는 저녁 식사', cost: '' },
        { time: '밤', place: '[루프탑 바 / 야시장]', memo: '시원한 맥주 한잔', cost: '' }
      ]
    },
    {
      day: 4,
      date: '1월 8일 (금)',
      emoji: '🍹',
      theme: '시티 투어 & 쇼핑 데이',
      items: [
        { time: '오전', place: '여유로운 오전 & 체크아웃', memo: '숙소 이동 시 짐 이동', cost: '' },
        { time: '점심', place: '[식당 이름 입력]', memo: '시티 맛집 방문', cost: '' },
        { time: '오후', place: '쇼핑몰 구경 & 카페', memo: '기념품 구매 및 휴식', cost: '' },
        { time: '저녁', place: '[식당 이름 입력]', memo: '분위기 좋은 레스토랑', cost: '' },
        { time: '밤', place: '[야경 명소 / 마사지]', memo: '야경 감상 또는 스파 받기', cost: '' }
      ]
    },
    {
      day: 5,
      date: '1월 9일 (토)',
      emoji: '🛍️',
      theme: '마지막 날 알차게 즐기기',
      items: [
        { time: '오전', place: '숙소 체크아웃', memo: '프론트에 짐 보관 맡기기', cost: '' },
        { time: '점심', place: '[식당 이름 입력]', memo: '맛집 도장깨기', cost: '' },
        { time: '오후', place: '기념품 쇼핑 & 예쁜 카페', memo: '선물 구매', cost: '' },
        { time: '저녁', place: '[식당 이름 입력]', memo: '여행 마지막 만찬', cost: '' },
        { time: '밤', place: '공항 이동', memo: '마사지 받고 공항으로 이동', cost: '' }
      ]
    },
    {
      day: 6,
      date: '1월 10일 (일)',
      emoji: '🛬',
      theme: '행복한 추억 안고 귀국!',
      items: [
        { time: '새벽', place: '공항 출발', memo: '면세점 구경 후 비행기 탑승', cost: '' },
        { time: '아침', place: '한국 도착', memo: '무사히 귀국 완료! 수고했어 ❤️', cost: '' }
      ]
    }
  ],
  checklist: [
    {
      category: '📄 필수 서류',
      color: 'ocean',
      items: [
        { text: '여권 (유효기간 6개월 이상)', checked: false },
        { text: 'eTravel(이트래블) QR코드 캡처', checked: false },
        { text: '항공권 E-티켓 & 숙소 바우처', checked: false },
        { text: '여행자 보험 증권', checked: false }
      ]
    },
    {
      category: '💳 금융 & 통신',
      color: 'coral',
      items: [
        { text: '트래블월렛 / 트래블로그 카드', checked: false },
        { text: '미국 달러($100 지폐 위주)', checked: false },
        { text: '유심 / 이심(eSIM) & 유심핀', checked: false },
        { text: '해외결제 가능 비상용 신용카드', checked: false }
      ]
    },
    {
      category: '🏊‍♀️ 물놀이 용품',
      color: 'ocean',
      items: [
        { text: '수영복 / 래쉬가드', checked: false },
        { text: '아쿠아슈즈 & 방수팩', checked: false },
        { text: '선글라스 & 모자', checked: false },
        { text: '방수 카메라 / 고프로 (선택)', checked: false }
      ]
    },
    {
      category: '👗 의류 & 잡화',
      color: 'coral',
      items: [
        { text: '여름 옷 (여분 넉넉히)', checked: false },
        { text: '얇은 가디건 (기내/실내 냉방 대비)', checked: false },
        { text: '커플 시밀러룩 💑', checked: false },
        { text: '편한 샌들 / 슬리퍼', checked: false }
      ]
    },
    {
      category: '💊 의약품 & 세면',
      color: 'ocean',
      items: [
        { text: '상비약 (지사제, 소화제, 진통제, 밴드)', checked: false },
        { text: '모기 기피제 & 버물리', checked: false },
        { text: '선크림 & 수딩 알로에 젤', checked: false },
        { text: '샤워기 필터 & 개인 세면도구', checked: false }
      ]
    },
    {
      category: '🔌 전자기기',
      color: 'coral',
      items: [
        { text: '휴대폰 충전기 & 케이블', checked: false },
        { text: '보조배터리 (반드시 기내 반입!)', checked: false },
        { text: '멀티어댑터 (110V 겸용)', checked: false },
        { text: '셀카봉 / 삼각대', checked: false }
      ]
    }
  ],
  budget: [
    { item: '✈️ 왕복 항공권 (2인)', est: 0, act: 0, method: '카드', note: '' },
    { item: '🏨 숙박비', est: 0, act: 0, method: '카드', note: '' },
    { item: '🐠 액티비티 / 투어', est: 0, act: 0, method: '현금/예약', note: '' },
    { item: '🍽️ 식비 / 카페 / 간식', est: 0, act: 0, method: '현금/카드', note: '' },
    { item: '🚕 교통비 (그랩 / 픽업)', est: 0, act: 0, method: '현금/카드', note: '' },
    { item: '💆‍♀️ 마사지 / 쇼핑 / 기타', est: 0, act: 0, method: '현금', note: '' }
  ]
};

export default function App() {
  const [appData, setAppData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return JSON.parse(JSON.stringify(defaultData));
  });

  const [toastMsg, setToastMsg] = useState('자동 저장되었습니다');
  const [showToastFlag, setShowToastFlag] = useState(false);
  const toastTimerRef = useRef<any>(null);

  const [activeDayFilter, setActiveDayFilter] = useState<any>('all');
  const [viewportMode, setViewportMode] = useState<'auto' | 'tablet' | 'mobile'>('auto');

  // Modals state
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [activeRoomCode, setActiveRoomCode] = useState<string | null>(() => localStorage.getItem(ROOM_STORAGE_KEY));
  const [joinInputCode, setJoinInputCode] = useState('');

  // Flight Edit Modal State
  const [isFlightModalOpen, setIsFlightModalOpen] = useState(false);
  const [flightForm, setFlightForm] = useState({
    outCode: '',
    outDep: '',
    outArr: '',
    inCode: '',
    inDep: '',
    inArr: ''
  });

  // Day Schedule Edit Modal State
  const [isDayModalOpen, setIsDayModalOpen] = useState(false);
  const [editingDayIdx, setEditingDayIdx] = useState(0);
  const [dayEditForm, setDayEditForm] = useState<any>({ day: 1, date: '', emoji: '', theme: '', items: [] });

  // New checklist input states per category
  const [newCheckInputs, setNewCheckInputs] = useState<{ [key: number]: string }>({});

  // New bucket item input states
  const [newBucketInputs, setNewBucketInputs] = useState<{ [key: string]: string }>({ food: '', activity: '', shopping: '' });

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setShowToastFlag(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setShowToastFlag(false);
    }, 2200);
  };

  const saveData = (notify = true) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    if (notify) showToast('자동 저장되었습니다');
  };

  useEffect(() => {
    saveData(false);
  }, [appData]);

  useEffect(() => {
    document.body.classList.remove('force-mobile', 'force-tablet');
    if (viewportMode === 'mobile') {
      document.body.classList.add('force-mobile');
    } else if (viewportMode === 'tablet') {
      document.body.classList.add('force-tablet');
    }
  }, [viewportMode]);

  const handleSimpleFieldChange = (key: string, value: string) => {
    setAppData((prev: any) => ({
      ...prev,
      simpleFields: {
        ...prev.simpleFields,
        [key]: value
      }
    }));
  };

  // Open Flight Edit Modal
  const openFlightModal = () => {
    setFlightForm({
      outCode: appData.simpleFields['flight-out-code'] || '',
      outDep: appData.simpleFields['flight-out-dep'] || '',
      outArr: appData.simpleFields['flight-out-arr'] || '',
      inCode: appData.simpleFields['flight-in-code'] || '',
      inDep: appData.simpleFields['flight-in-dep'] || '',
      inArr: appData.simpleFields['flight-in-arr'] || ''
    });
    setIsFlightModalOpen(true);
  };

  const saveFlightForm = () => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.simpleFields['flight-out-code'] = flightForm.outCode;
      copy.simpleFields['flight-out-dep'] = flightForm.outDep;
      copy.simpleFields['flight-out-arr'] = flightForm.outArr;
      copy.simpleFields['flight-in-code'] = flightForm.inCode;
      copy.simpleFields['flight-in-dep'] = flightForm.inDep;
      copy.simpleFields['flight-in-arr'] = flightForm.inArr;
      return copy;
    });
    setIsFlightModalOpen(false);
    showToast('항공편 스케줄이 수정되었습니다 ✈️');
  };

  // Open Day Schedule Edit Modal
  const openDayModal = (dayIdx: number) => {
    setEditingDayIdx(dayIdx);
    setDayEditForm(JSON.parse(JSON.stringify(appData.days[dayIdx])));
    setIsDayModalOpen(true);
  };

  const saveDayModal = () => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.days[editingDayIdx] = dayEditForm;
      return copy;
    });
    setIsDayModalOpen(false);
    showToast(`DAY ${dayEditForm.day} 일정이 수정되었습니다 📅`);
  };

  // Add new Day to trip
  const addDay = () => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      const nextDayNum = copy.days.length + 1;
      copy.days.push({
        day: nextDayNum,
        date: `${nextDayNum}일차`,
        emoji: '🌴',
        theme: '새로운 여행 일정',
        items: [
          { time: '오전', place: '일정 입력', memo: '상세 메모', cost: '' }
        ]
      });
      return copy;
    });
    showToast('새로운 여행 일자(DAY)가 추가되었습니다 ✨');
  };

  // Delete Day from trip
  const deleteDayFromModal = () => {
    if (appData.days.length <= 1) {
      showToast('최소 1개의 일자는 유지되어야 합니다!');
      return;
    }
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.days.splice(editingDayIdx, 1);
      copy.days.forEach((d: any, idx: number) => {
        d.day = idx + 1;
      });
      return copy;
    });
    setIsDayModalOpen(false);
    setActiveDayFilter('all');
    showToast('해당 일정이 삭제되었습니다.');
  };

  // Checklist updates
  const toggleCheck = (catIdx: number, itemIdx: number) => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.checklist[catIdx].items[itemIdx].checked = !copy.checklist[catIdx].items[itemIdx].checked;
      return copy;
    });
  };

  const addChecklistItem = (catIdx: number) => {
    const text = (newCheckInputs[catIdx] || '').trim();
    if (!text) return;
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.checklist[catIdx].items.push({ text, checked: false });
      return copy;
    });
    setNewCheckInputs(prev => ({ ...prev, [catIdx]: '' }));
    showToast('준비물이 추가되었습니다');
  };

  const deleteChecklistItem = (catIdx: number, itemIdx: number) => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.checklist[catIdx].items.splice(itemIdx, 1);
      return copy;
    });
    showToast('준비물이 삭제되었습니다');
  };

  // Bucket list checklist updates
  const toggleBucketCheck = (category: 'food' | 'activity' | 'shopping', itemIdx: number) => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      if (!copy.bucket) copy.bucket = { food: [], activity: [], shopping: [] };
      copy.bucket[category][itemIdx].checked = !copy.bucket[category][itemIdx].checked;
      return copy;
    });
  };

  const addBucketItem = (category: 'food' | 'activity' | 'shopping') => {
    const text = (newBucketInputs[category] || '').trim();
    if (!text) return;
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      if (!copy.bucket) copy.bucket = { food: [], activity: [], shopping: [] };
      copy.bucket[category].push({ text, checked: false });
      return copy;
    });
    setNewBucketInputs(prev => ({ ...prev, [category]: '' }));
    showToast('버킷리스트 항목이 추가되었습니다 ✨');
  };

  const deleteBucketItem = (category: 'food' | 'activity' | 'shopping', itemIdx: number) => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      if (!copy.bucket) copy.bucket = { food: [], activity: [], shopping: [] };
      copy.bucket[category].splice(itemIdx, 1);
      return copy;
    });
    showToast('버킷리스트 항목이 삭제되었습니다');
  };

  // Budget updates
  const updateBudgetField = (idx: number, field: string, val: string) => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.budget[idx][field] = val;
      return copy;
    });
  };

  const updateBudgetNum = (idx: number, field: string, val: string) => {
    const num = parseInt(val) || 0;
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.budget[idx][field] = num;
      return copy;
    });
  };

  const addBudgetRow = () => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.budget.push({ item: '새 항목', est: 0, act: 0, method: '카드/현금', note: '' });
      return copy;
    });
    showToast('경비 항목이 추가되었습니다');
  };

  const deleteBudgetRow = (idx: number) => {
    setAppData((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      copy.budget.splice(idx, 1);
      return copy;
    });
    showToast('경비 항목이 삭제되었습니다');
  };

  const confirmReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAppData(JSON.parse(JSON.stringify(defaultData)));
    setIsResetModalOpen(false);
    showToast('계획표가 기본 양식으로 초기화되었습니다');
  };

  const generateRoomCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const createShareRoom = () => {
    const code = generateRoomCode();
    setActiveRoomCode(code);
    localStorage.setItem(ROOM_STORAGE_KEY, code);
    setIsShareModalOpen(false);
    showToast(`공유방(${code})이 생성되었습니다!`);
  };

  const joinShareRoomFromInput = () => {
    const code = joinInputCode.trim().toUpperCase();
    if (code.length !== 6) {
      showToast('6자리 초대 코드를 정확히 입력해주세요!');
      return;
    }
    setActiveRoomCode(code);
    localStorage.setItem(ROOM_STORAGE_KEY, code);
    setIsShareModalOpen(false);
    showToast(`공유방(${code})에 입장했습니다!`);
  };

  const disconnectRoom = () => {
    setActiveRoomCode(null);
    localStorage.removeItem(ROOM_STORAGE_KEY);
    setIsShareModalOpen(false);
    showToast('공유방 연결이 해제되었습니다.');
  };

  const copyRoomCode = () => {
    if (!activeRoomCode) return;
    navigator.clipboard?.writeText(activeRoomCode);
    showToast(`초대 코드(${activeRoomCode})가 복사되었습니다!`);
  };

  const copyShareLink = () => {
    if (!activeRoomCode) return;
    const link = `${window.location.origin}${window.location.pathname}#room=${activeRoomCode}`;
    navigator.clipboard?.writeText(link);
    showToast('초대 링크가 복사되었습니다! 💌');
  };

  const sumEst = appData.budget.reduce((acc: number, r: any) => acc + (Number(r.est) || 0), 0);
  const sumAct = appData.budget.reduce((acc: number, r: any) => acc + (Number(r.act) || 0), 0);
  const diff = sumEst - sumAct;

  let totalCheck = 0;
  let checkedCheck = 0;
  appData.checklist.forEach((cat: any) => {
    cat.items.forEach((item: any) => {
      totalCheck++;
      if (item.checked) checkedCheck++;
    });
  });
  const checkPct = totalCheck === 0 ? 0 : Math.round((checkedCheck / totalCheck) * 100);

  return (
    <div className="antialiased min-h-screen">
      {/* Toast Notification */}
      <div className={`fixed bottom-20 md:bottom-5 right-5 bg-slate-800 text-white px-4 py-2.5 rounded-full shadow-lg text-sm flex items-center gap-2 transform transition-all duration-300 z-50 no-print ${showToastFlag ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <i className="fa-solid fa-check-circle text-ocean"></i>
        <span>{toastMsg}</span>
      </div>

      {/* Reset Modal */}
      {isResetModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 no-print">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl text-center">
            <div className="w-14 h-14 bg-coral-light text-coral rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              <i className="fa-solid fa-rotate-left"></i>
            </div>
            <h3 className="font-cute text-xl text-slate-800 mb-2">계획표를 초기화할까요?</h3>
            <p className="text-sm text-slate-500 mb-6">지금까지 작성하신 모든 내용이 기본 양식으로 되돌아갑니다.</p>
            <div className="flex gap-3">
              <button onClick={() => setIsResetModalOpen(false)} className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition">취소</button>
              <button onClick={confirmReset} className="flex-1 py-2.5 rounded-xl bg-coral hover:bg-coral-dark text-white font-medium transition">초기화</button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 no-print">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setIsShareModalOpen(false)} className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition">
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>

            <div className="text-center mb-5">
              <div className="w-14 h-14 bg-ocean-light text-ocean rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">
                <i className="fa-solid fa-heart-circle-bolt"></i>
              </div>
              <h3 className="font-cute text-2xl text-slate-800">커플 실시간 공유 & 동기화</h3>
              <p className="text-xs text-slate-500 mt-1">초대 코드를 공유하면 둘이서 동시에 일정을 보고 수정할 수 있어요!</p>
            </div>

            {!activeRoomCode ? (
              <div className="space-y-4">
                <div className="bg-ocean-light/50 p-4 rounded-2xl border border-ocean/20 text-center space-y-2.5">
                  <p className="text-xs font-bold text-ocean-dark">✨ 처음 방을 만드시나요?</p>
                  <p className="text-xs text-slate-600">현재 작성된 계획표를 바탕으로 커플 전용 공유방을 생성합니다.</p>
                  <button onClick={createShareRoom} className="w-full py-2.5 rounded-xl bg-ocean hover:bg-ocean-dark text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2">
                    <i className="fa-solid fa-plus-circle"></i> 새 공유방 만들기
                  </button>
                </div>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-200"></div>
                  <span className="flex-shrink mx-3 text-xs text-slate-400">또는 초대 코드가 있다면</span>
                  <div className="flex-grow border-t border-slate-200"></div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70 space-y-2.5">
                  <label className="text-xs font-bold text-slate-700 block">🔑 6자리 초대 코드 입력</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      maxLength={6} 
                      value={joinInputCode} 
                      onChange={(e) => setJoinInputCode(e.target.value)} 
                      placeholder="예: A7K9P2" 
                      className="flex-1 uppercase text-center font-bold tracking-widest text-base bg-white border border-slate-300 focus:border-coral rounded-xl px-3 py-2 outline-none" 
                    />
                    <button onClick={joinShareRoomFromInput} className="px-5 py-2 rounded-xl bg-coral hover:bg-coral-dark text-white font-bold text-sm transition">
                      입장하기
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> 실시간 동기화 연결됨
                  </span>
                  <div className="pt-1">
                    <span className="text-xs text-slate-500 block">우리 커플 공유 코드</span>
                    <div className="flex items-center justify-center gap-2 mt-1">
                      <span className="font-mono text-2xl font-extrabold tracking-widest text-slate-800 bg-white px-4 py-1.5 rounded-xl border border-emerald-200 select-all">{activeRoomCode}</span>
                      <button onClick={copyRoomCode} className="p-2.5 bg-white hover:bg-emerald-100 text-emerald-700 rounded-xl border border-emerald-200 transition" title="코드 복사">
                        <i className="fa-regular fa-copy"></i>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <button onClick={copyShareLink} className="w-full py-2.5 rounded-xl bg-ocean hover:bg-ocean-dark text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2">
                    <i className="fa-solid fa-link"></i> 여자친구에게 보낼 초대 링크 복사
                  </button>
                  <button onClick={disconnectRoom} className="w-full py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 font-medium text-xs transition">
                    공유방 연결 해제 (내 기기만 보기)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Flight Edit Modal */}
      {isFlightModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 no-print">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-cute text-xl text-slate-800 flex items-center gap-2">
                <i className="fa-solid fa-plane text-ocean"></i> 항공편 스케줄 수정
              </h3>
              <button onClick={() => setIsFlightModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="bg-slate-50 p-4 rounded-2xl space-y-3">
                <h4 className="font-bold text-ocean">🛫 가는 편 항공 스케줄</h4>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">항공사 및 편명</label>
                  <input 
                    type="text" 
                    value={flightForm.outCode} 
                    onChange={(e) => setFlightForm({ ...flightForm, outCode: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-ocean"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-500 block mb-1">출발 시간 (예: 20:30)</label>
                    <input 
                      type="text" 
                      value={flightForm.outDep} 
                      onChange={(e) => setFlightForm({ ...flightForm, outDep: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-ocean"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 block mb-1">도착 시간 (예: 00:10)</label>
                    <input 
                      type="text" 
                      value={flightForm.outArr} 
                      onChange={(e) => setFlightForm({ ...flightForm, outArr: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-ocean"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl space-y-3">
                <h4 className="font-bold text-coral">🛬 오는 편 항공 스케줄</h4>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">항공사 및 편명</label>
                  <input 
                    type="text" 
                    value={flightForm.inCode} 
                    onChange={(e) => setFlightForm({ ...flightForm, inCode: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-coral"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-500 block mb-1">출발 시간 (예: 01:20)</label>
                    <input 
                      type="text" 
                      value={flightForm.inDep} 
                      onChange={(e) => setFlightForm({ ...flightForm, inDep: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-coral"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 block mb-1">도착 시간 (예: 06:50)</label>
                    <input 
                      type="text" 
                      value={flightForm.inArr} 
                      onChange={(e) => setFlightForm({ ...flightForm, inArr: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-coral"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button onClick={() => setIsFlightModalOpen(false)} className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition">취소</button>
              <button onClick={saveFlightForm} className="flex-1 py-2.5 rounded-xl bg-ocean hover:bg-ocean-dark text-white font-medium transition">저장하기</button>
            </div>
          </div>
        </div>
      )}

      {/* Day Schedule Edit Modal */}
      {isDayModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 no-print">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-cute text-xl text-slate-800 flex items-center gap-2">
                <i className="fa-solid fa-calendar-days text-coral"></i> DAY {dayEditForm.day} 일정 편집
              </h3>
              <div className="flex items-center gap-2">
                <button onClick={deleteDayFromModal} className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl text-xs font-bold transition flex items-center gap-1">
                  <i className="fa-solid fa-trash-can"></i> 이 일자 삭제
                </button>
                <button onClick={() => setIsDayModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <i className="fa-solid fa-xmark text-lg"></i>
                </button>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-500 block mb-1">날짜 (예: 1월 5일 (화))</label>
                  <input 
                    type="text" 
                    value={dayEditForm.date} 
                    onChange={(e) => setDayEditForm({ ...dayEditForm, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-coral"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">이모지 아이콘</label>
                  <input 
                    type="text" 
                    value={dayEditForm.emoji} 
                    onChange={(e) => setDayEditForm({ ...dayEditForm, emoji: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-coral"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 block mb-1">이날의 테마</label>
                  <input 
                    type="text" 
                    value={dayEditForm.theme} 
                    onChange={(e) => setDayEditForm({ ...dayEditForm, theme: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-coral"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-700 text-sm">타임테이블 항목 목록</h4>
                  <button 
                    onClick={() => {
                      const items = [...(dayEditForm.items || []), { time: '시간', place: '', memo: '', cost: '' }];
                      setDayEditForm({ ...dayEditForm, items });
                    }} 
                    className="text-xs bg-coral-light hover:bg-coral text-coral hover:text-white px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1"
                  >
                    <i className="fa-solid fa-plus"></i> 항목 추가
                  </button>
                </div>

                <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                  {dayEditForm.items?.map((item: any, iIdx: number) => (
                    <div key={iIdx} className="bg-slate-50 p-3 rounded-2xl border border-slate-200/60 space-y-2 relative group">
                      <button 
                        onClick={() => {
                          const items = [...dayEditForm.items];
                          items.splice(iIdx, 1);
                          setDayEditForm({ ...dayEditForm, items });
                        }} 
                        className="absolute top-2 right-2 text-slate-400 hover:text-coral p-1"
                        title="항목 삭제"
                      >
                        <i className="fa-solid fa-trash-can text-xs"></i>
                      </button>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <div>
                          <span className="text-[11px] text-slate-400 block">시간</span>
                          <input 
                            type="text" 
                            value={item.time} 
                            onChange={(e) => {
                              const items = [...dayEditForm.items];
                              items[iIdx].time = e.target.value;
                              setDayEditForm({ ...dayEditForm, items });
                            }}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs outline-none"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <span className="text-[11px] text-slate-400 block">일정 / 장소</span>
                          <input 
                            type="text" 
                            value={item.place} 
                            onChange={(e) => {
                              const items = [...dayEditForm.items];
                              items[iIdx].place = e.target.value;
                              setDayEditForm({ ...dayEditForm, items });
                            }}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold outline-none"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="sm:col-span-2">
                          <span className="text-[11px] text-slate-400 block">상세 내용 및 메모</span>
                          <input 
                            type="text" 
                            value={item.memo} 
                            onChange={(e) => {
                              const items = [...dayEditForm.items];
                              items[iIdx].memo = e.target.value;
                              setDayEditForm({ ...dayEditForm, items });
                            }}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs outline-none"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] text-slate-400 block">예상 비용</span>
                          <input 
                            type="text" 
                            value={item.cost} 
                            onChange={(e) => {
                              const items = [...dayEditForm.items];
                              items[iIdx].cost = e.target.value;
                              setDayEditForm({ ...dayEditForm, items });
                            }}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button onClick={() => setIsDayModalOpen(false)} className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition">취소</button>
              <button onClick={saveDayModal} className="flex-1 py-2.5 rounded-xl bg-coral hover:bg-coral-dark text-white font-medium transition">변경사항 저장</button>
            </div>
          </div>
        </div>
      )}

      {/* Main Shell */}
      <div id="app-shell" className="transition-all duration-300">

        {/* Top Floating Action Bar */}
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/70 shadow-sm no-print">
          <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <nav className="desktop-nav hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full text-sm font-medium">
              <a href="#section-info" className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-ocean transition">✈️ 항공·숙소</a>
              <a href="#section-schedule" className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-ocean transition">📅 일자별 일정</a>
              <a href="#section-checklist" className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-ocean transition">🎒 준비물</a>
              <a href="#section-budget" className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-ocean transition">💰 경비 정산</a>
              <a href="#section-bucket" className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-ocean transition">📌 버킷리스트</a>
            </nav>

            <div className="flex items-center bg-slate-100/90 p-1 rounded-full text-xs font-medium border border-slate-200/60" title="화면 보기 모드 전환">
              <button onClick={() => { setViewportMode('auto'); showToast('💻 기본(반응형 PC) 모드로 전환되었습니다'); }} className={`viewport-btn px-2.5 py-1.5 rounded-full transition flex items-center gap-1 ${viewportMode === 'auto' ? 'bg-white text-slate-800 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                <i className="fa-solid fa-desktop text-[11px] text-ocean"></i>
                <span>기본(PC)</span>
              </button>
              <button onClick={() => { setViewportMode('tablet'); showToast('📟 아이패드(태블릿) 보기 모드로 전환되었습니다'); }} className={`viewport-btn px-2.5 py-1.5 rounded-full transition flex items-center gap-1 ${viewportMode === 'tablet' ? 'bg-white text-slate-800 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                <i className="fa-solid fa-tablet-screen-button text-[11px]"></i>
                <span>아이패드</span>
              </button>
              <button onClick={() => { setViewportMode('mobile'); showToast('📱 핸드폰 보기 모드로 전환되었습니다'); }} className={`viewport-btn px-2.5 py-1.5 rounded-full transition flex items-center gap-1 ${viewportMode === 'mobile' ? 'bg-white text-slate-800 font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                <i className="fa-solid fa-mobile-screen-button text-[11px]"></i>
                <span>핸드폰</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 ml-auto">
              <button onClick={() => setIsShareModalOpen(true)} className={`px-3 sm:px-3.5 py-2 rounded-full text-white text-xs sm:text-sm font-bold shadow-sm flex items-center gap-1.5 transition ${activeRoomCode ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-coral hover:bg-coral-dark'}`}>
                <i className="fa-solid fa-user-group"></i>
                <span>{activeRoomCode ? `실시간 연결됨 (${activeRoomCode})` : '공유 / 동기화'}</span>
              </button>
              <button onClick={() => window.print()} className="px-3 sm:px-3.5 py-2 rounded-full bg-ocean hover:bg-ocean-dark text-white text-xs sm:text-sm font-medium shadow-sm flex items-center gap-1.5 transition">
                <i className="fa-solid fa-print"></i>
                <span className="hidden sm:inline">인쇄 / PDF</span>
              </button>
              <button onClick={() => setIsResetModalOpen(true)} className="p-2 sm:px-3 sm:py-2 rounded-full bg-slate-100 hover:bg-coral-light hover:text-coral text-slate-600 text-xs sm:text-sm font-medium flex items-center gap-1.5 transition" title="초기화">
                <i className="fa-solid fa-rotate-left"></i>
                <span className="hidden md:inline">초기화</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Container */}
        <main className="max-w-5xl mx-auto px-4 pt-8 space-y-10">

          {/* 1. Hero Banner */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ocean via-[#15B8C4] to-coral text-white p-8 sm:p-10 shadow-lg">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-16 -left-10 w-56 h-56 bg-coral/30 rounded-full blur-xl"></div>

            <div className="relative z-10 text-center space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium">
                <span>🗓️</span>
                <span 
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => handleSimpleFieldChange('hero-dates', e.currentTarget.innerText)}
                  className="outline-none px-1 rounded hover:bg-white/20 focus:bg-white/30"
                >
                  {appData.simpleFields['hero-dates']}
                </span>
              </div>
              
              <h1 className="font-cute text-3xl sm:text-5xl tracking-wide drop-shadow-sm">
                <span 
                  contentEditable 
                  suppressContentEditableWarning 
                  onBlur={(e) => handleSimpleFieldChange('hero-title', e.currentTarget.innerHTML)}
                  className="hover:bg-white/20 focus:bg-white/30 focus:ring-0 rounded px-2"
                >
                  {appData.simpleFields['hero-title']}
                </span>
              </h1>

              <div className="flex flex-wrap justify-center items-center gap-3 pt-2 text-sm sm:text-base">
                <div className="bg-white/95 text-slate-800 px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2">
                  <span className="text-coral font-bold">💑 여행자:</span>
                  <span 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => handleSimpleFieldChange('hero-couple', e.currentTarget.innerText)}
                    className="font-medium outline-none px-1 rounded hover:bg-slate-100 focus:bg-white"
                  >
                    {appData.simpleFields['hero-couple']}
                  </span>
                </div>
                <div className="bg-white/95 text-slate-800 px-4 py-2 rounded-2xl shadow-sm flex items-center gap-2">
                  <span className="text-ocean font-bold">✨ 여행 테마:</span>
                  <span 
                    contentEditable 
                    suppressContentEditableWarning 
                    onBlur={(e) => handleSimpleFieldChange('hero-theme', e.currentTarget.innerText)}
                    className="font-medium outline-none px-1 rounded hover:bg-slate-100 focus:bg-white"
                  >
                    {appData.simpleFields['hero-theme']}
                  </span>
                </div>
              </div>
              <p className="text-xs text-white/85 pt-2 no-print">💡 날짜, 일정, 기간(몇 박 며칠든 자유롭게 추가/삭제)을 수정하여 다음 여행에도 완벽하게 활용하세요!</p>
            </div>
          </section>

          {/* 2. 항공 및 숙소 기본 정보 */}
          <section id="section-info" className="scroll-mt-20">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-xl bg-ocean-light text-ocean flex items-center justify-center text-lg">✈️</span>
              <h2 className="font-cute text-2xl text-slate-800">1. 항공 & 숙소 기본 정보</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Flight Card */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <i className="fa-solid fa-plane-departure text-ocean"></i> 항공편 스케줄
                  </h3>
                  <div className="flex items-center gap-2">
                    <button onClick={openFlightModal} className="px-3 py-1 bg-ocean-light hover:bg-ocean text-ocean hover:text-white rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm">
                      <i className="fa-solid fa-pen-to-square"></i> 항공편 수정
                    </button>
                    <span className="text-xs bg-ocean-light text-ocean px-2.5 py-1 rounded-full font-medium">직항 / 경유</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="bg-slate-50 p-3.5 rounded-2xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-ocean">🛫 가는 편 스케줄</span>
                      <span className="text-xs bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600 font-bold">
                        {appData.simpleFields['flight-out-code']}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700 pt-1">
                      <div>
                        <span className="text-xs text-slate-400 block">출발 시간</span>
                        <span className="font-bold text-base">{appData.simpleFields['flight-out-dep']}</span>
                      </div>
                      <i className="fa-solid fa-arrow-right text-slate-300"></i>
                      <div className="text-right">
                        <span className="text-xs text-slate-400 block">도착 시간</span>
                        <span className="font-bold text-base">{appData.simpleFields['flight-out-arr']}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-2xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-coral">🛬 오는 편 스케줄</span>
                      <span className="text-xs bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600 font-bold">
                        {appData.simpleFields['flight-in-code']}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700 pt-1">
                      <div>
                        <span className="text-xs text-slate-400 block">출발 시간</span>
                        <span className="font-bold text-base">{appData.simpleFields['flight-in-dep']}</span>
                      </div>
                      <i className="fa-solid fa-arrow-right text-slate-300"></i>
                      <div className="text-right">
                        <span className="text-xs text-slate-400 block">도착 시간</span>
                        <span className="font-bold text-base">{appData.simpleFields['flight-in-arr']}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hotel & Essential Info Card */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <i className="fa-solid fa-hotel text-coral"></i> 숙소 및 예약 정보
                  </h3>
                  <span className="text-xs bg-coral-light text-coral px-2.5 py-1 rounded-full font-medium">숙소 정보</span>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 p-2.5 rounded-2xl bg-coral-light/40">
                    <span className="bg-coral text-white text-xs font-bold px-2 py-1 rounded-lg mt-0.5">숙소 1</span>
                    <div className="flex-1">
                      <div 
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => handleSimpleFieldChange('hotel1-name', e.currentTarget.innerText)}
                        className="font-bold text-slate-800 block outline-none"
                      >
                        {appData.simpleFields['hotel1-name']}
                      </div>
                      <div 
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => handleSimpleFieldChange('hotel1-date', e.currentTarget.innerText)}
                        className="text-xs text-slate-500 block mt-0.5 outline-none"
                      >
                        {appData.simpleFields['hotel1-date']}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-2xl bg-ocean-light/40">
                    <span className="bg-ocean text-white text-xs font-bold px-2 py-1 rounded-lg mt-0.5">숙소 2</span>
                    <div className="flex-1">
                      <div 
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => handleSimpleFieldChange('hotel2-name', e.currentTarget.innerText)}
                        className="font-bold text-slate-800 block outline-none"
                      >
                        {appData.simpleFields['hotel2-name']}
                      </div>
                      <div 
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => handleSimpleFieldChange('hotel2-date', e.currentTarget.innerText)}
                        className="text-xs text-slate-500 block mt-0.5 outline-none"
                      >
                        {appData.simpleFields['hotel2-date']}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-xs text-slate-400 block">📶 유심 / 이심 / 로밍</span>
                      <span 
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => handleSimpleFieldChange('info-sim', e.currentTarget.innerText)}
                        className="font-medium text-slate-700 text-xs mt-0.5 block outline-none"
                      >
                        {appData.simpleFields['info-sim']}
                      </span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl">
                      <span className="text-xs text-slate-400 block">🛡️ 픽업 & 여행자보험</span>
                      <span 
                        contentEditable 
                        suppressContentEditableWarning 
                        onBlur={(e) => handleSimpleFieldChange('info-insurance', e.currentTarget.innerText)}
                        className="font-medium text-slate-700 text-xs mt-0.5 block outline-none"
                      >
                        {appData.simpleFields['info-insurance']}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. 일자별 상세 일정 (타임테이블) */}
          <section id="section-schedule" className="scroll-mt-20">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-coral-light text-coral flex items-center justify-center text-lg">📅</span>
                <h2 className="font-cute text-2xl text-slate-800">2. 일자별 상세 타임테이블</h2>
              </div>
              
              <div className="flex items-center gap-2">
                <button onClick={addDay} className="px-3 py-1.5 rounded-xl bg-ocean hover:bg-ocean-dark text-white text-xs font-bold transition flex items-center gap-1 shadow-sm no-print">
                  <i className="fa-solid fa-calendar-plus"></i> 새 여행 일자(DAY) 추가
                </button>
              </div>
            </div>

            {/* Day Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 mb-4 no-print" id="day-tabs">
              <button 
                onClick={() => setActiveDayFilter('all')} 
                className={`px-3 py-1.5 rounded-full text-xs transition ${activeDayFilter === 'all' ? 'font-bold bg-slate-800 text-white' : 'font-medium bg-white text-slate-600 hover:bg-ocean-light border border-slate-200'}`}
              >
                전체 보기
              </button>
              {appData.days.map((dObj: any) => (
                <button 
                  key={dObj.day} 
                  onClick={() => setActiveDayFilter(dObj.day)} 
                  className={`px-3 py-1.5 rounded-full text-xs transition ${activeDayFilter === dObj.day ? 'font-bold bg-slate-800 text-white' : 'font-medium bg-white text-slate-600 hover:bg-ocean-light border border-slate-200'}`}
                >
                  DAY {dObj.day} ({dObj.date.split(' ')[0]})
                </button>
              ))}
            </div>

            {/* Days Container */}
            <div className="space-y-6">
              {appData.days.map((dayObj: any, dayIdx: number) => {
                if (activeDayFilter !== 'all' && activeDayFilter !== dayObj.day) return null;
                const isCoral = dayObj.day % 2 === 0;
                const badgeBg = isCoral ? 'bg-coral text-white' : 'bg-ocean text-white';
                const borderAccent = isCoral ? 'border-coral/20' : 'border-ocean/20';

                return (
                  <div key={dayObj.day} className={`day-card bg-white rounded-3xl shadow-sm border ${borderAccent} overflow-hidden transition-all`} data-day={dayObj.day}>
                    <div className="px-5 py-4 bg-slate-50/70 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className={`${badgeBg} font-cute px-3 py-1 rounded-xl text-sm shadow-sm`}>DAY {dayObj.day}</span>
                        <span className="font-bold text-slate-700 text-sm sm:text-base">{dayObj.date} {dayObj.emoji}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 text-sm">
                          <span className="text-xs text-slate-400">테마:</span>
                          <span className="font-medium text-slate-700">{dayObj.theme}</span>
                        </div>
                        <button 
                          onClick={() => openDayModal(dayIdx)} 
                          className="px-3 py-1.5 bg-slate-100 hover:bg-ocean hover:text-white text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm no-print"
                        >
                          <i className="fa-solid fa-pen-to-square"></i> 날짜·일정 수정
                        </button>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="responsive-table w-full text-left border-collapse">
                        <thead>
                          <tr className="text-[11px] text-slate-400 border-b border-slate-100 bg-white">
                            <th className="py-2 px-3 sm:px-4 font-medium">시간</th>
                            <th className="py-2 px-3 sm:px-4 font-medium">일정 / 장소</th>
                            <th className="py-2 px-3 sm:px-4 font-medium">상세 내용 및 메모</th>
                            <th className="py-2 px-3 sm:px-4 font-medium text-right">예상 비용</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100/80">
                          {dayObj.items.map((item: any, itemIdx: number) => (
                            <tr key={itemIdx} className="schedule-row group hover:bg-slate-50/80 transition">
                              <td className="py-3 px-3 sm:px-4 w-24 sm:w-28 align-top">
                                <span className={`font-bold text-xs sm:text-sm ${isCoral ? 'text-coral' : 'text-ocean'} bg-slate-100/80 px-2.5 py-1 rounded-lg`}>
                                  {item.time}
                                </span>
                              </td>
                              <td className="py-3 px-3 sm:px-4 w-1/3 align-top">
                                <div className="font-bold text-slate-800 text-sm">
                                  {item.place}
                                </div>
                              </td>
                              <td className="py-3 px-3 sm:px-4 align-top">
                                <div className="text-slate-600 text-xs sm:text-sm">
                                  {item.memo}
                                </div>
                              </td>
                              <td className="py-3 px-3 sm:px-4 w-24 sm:w-28 text-right align-top">
                                <div className="inline-flex items-center gap-1">
                                  <span className="mobile-only-label hidden text-[11px] text-slate-400">예상 비용:</span>
                                  <div className="text-slate-500 text-xs sm:text-sm">
                                    {item.cost}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4. 커플 여행 준비물 체크리스트 */}
          <section id="section-checklist" className="scroll-mt-20">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-ocean-light text-ocean flex items-center justify-center text-lg">🎒</span>
                <h2 className="font-cute text-2xl text-slate-800">3. 커플 여행 준비물 체크리스트</h2>
              </div>
              
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
                <span className="text-xs font-bold text-slate-600">짐 싸기 진행률</span>
                <div className="w-28 sm:w-36 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-ocean to-coral transition-all duration-300" style={{ width: `${checkPct}%` }}></div>
                </div>
                <span className="text-xs font-bold text-ocean">{checkPct}% ({checkedCheck}/{totalCheck})</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {appData.checklist.map((catObj: any, catIdx: number) => {
                const isCoral = catObj.color === 'coral';
                const accentColor = isCoral ? 'text-coral' : 'text-ocean';
                const checkColor = isCoral ? 'accent-[#FF7E67]' : 'accent-[#00A8B5]';

                return (
                  <div key={catIdx} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
                    <div>
                      <h3 className={`font-bold ${accentColor} text-base mb-3 pb-2 border-b border-slate-100`}>{catObj.category}</h3>
                      <ul className="space-y-1">
                        {catObj.items.map((item: any, itemIdx: number) => (
                          <li key={itemIdx} className="group flex items-center justify-between gap-2 py-2 px-2 rounded-xl hover:bg-slate-50 transition">
                            <label className="flex items-center gap-3 cursor-pointer flex-1 select-none min-h-[32px]">
                              <input 
                                type="checkbox" 
                                checked={item.checked} 
                                onChange={() => toggleCheck(catIdx, itemIdx)} 
                                className={`w-5 h-5 rounded ${checkColor} cursor-pointer`} 
                              />
                              <span className={`text-sm ${item.checked ? 'line-through text-slate-400' : 'text-slate-700'} transition`}>{item.text}</span>
                            </label>
                            <button onClick={() => deleteChecklistItem(catIdx, itemIdx)} className="opacity-60 sm:opacity-0 group-hover:opacity-100 text-slate-300 hover:text-coral text-xs p-2 no-print" title="삭제">
                              <i className="fa-solid fa-xmark"></i>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-50 flex items-center gap-1 no-print">
                      <input 
                        type="text" 
                        value={newCheckInputs[catIdx] || ''} 
                        onChange={(e) => setNewCheckInputs({ ...newCheckInputs, [catIdx]: e.target.value })} 
                        placeholder="+ 준비물 추가..." 
                        onKeyDown={(e) => { if (e.key === 'Enter') addChecklistItem(catIdx); }} 
                        className="w-full text-xs bg-slate-50 px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-ocean" 
                      />
                      <button onClick={() => addChecklistItem(catIdx)} className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition">추가</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. 경비 예산 정산표 */}
          <section id="section-budget" className="scroll-mt-20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-coral-light text-coral flex items-center justify-center text-lg">💰</span>
                <h2 className="font-cute text-2xl text-slate-800">4. 커플 경비 예산 정산표</h2>
              </div>
              <span className="text-xs text-slate-500">숫자를 입력하면 합계가 자동 계산됩니다 ✨</span>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="responsive-table w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100">
                    <tr>
                      <th className="py-3.5 px-4">항목</th>
                      <th className="py-3.5 px-4 text-right">예상 비용 (원)</th>
                      <th className="py-3.5 px-4 text-right">실제 지출 (원)</th>
                      <th className="py-3.5 px-4">결제 방식</th>
                      <th className="py-3.5 px-4">비고 / 메모</th>
                      <th className="py-3.5 px-2 w-10 no-print"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {appData.budget.map((row: any, idx: number) => (
                      <tr key={idx} className="budget-row group hover:bg-slate-50/70 transition">
                        <td className="py-3 px-4 font-medium text-slate-800">
                          <span 
                            contentEditable 
                            suppressContentEditableWarning 
                            onBlur={(e) => updateBudgetField(idx, 'item', e.currentTarget.innerText)}
                            className="outline-none px-1 rounded hover:bg-slate-100"
                          >
                            {row.item}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center justify-between w-full sm:w-auto gap-2">
                            <span className="mobile-only-label hidden text-xs text-slate-400">예상 비용(원):</span>
                            <input 
                              type="number" 
                              value={row.est || ''} 
                              placeholder="0" 
                              onChange={(e) => updateBudgetNum(idx, 'est', e.target.value)} 
                              className="w-32 sm:w-28 text-right bg-slate-50 focus:bg-white border border-transparent focus:border-ocean rounded-lg px-2.5 py-1.5 outline-none text-slate-700" 
                            />
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center justify-between w-full sm:w-auto gap-2">
                            <span className="mobile-only-label hidden text-xs text-slate-400">실제 지출(원):</span>
                            <input 
                              type="number" 
                              value={row.act || ''} 
                              placeholder="0" 
                              onChange={(e) => updateBudgetNum(idx, 'act', e.target.value)} 
                              className="w-32 sm:w-28 text-right bg-slate-50 focus:bg-white border border-transparent focus:border-coral rounded-lg px-2.5 py-1.5 outline-none text-slate-700" 
                            />
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="inline-flex items-center gap-2">
                            <span className="mobile-only-label hidden text-xs text-slate-400">결제 방식:</span>
                            <span 
                              contentEditable 
                              suppressContentEditableWarning 
                              onBlur={(e) => updateBudgetField(idx, 'method', e.currentTarget.innerText)}
                              className="text-xs bg-slate-100 px-2.5 py-1 rounded-full text-slate-600 outline-none"
                            >
                              {row.method}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-slate-500 text-xs">
                          <span 
                            contentEditable 
                            suppressContentEditableWarning 
                            onBlur={(e) => updateBudgetField(idx, 'note', e.currentTarget.innerText)}
                            className="outline-none"
                          >
                            {row.note}
                          </span>
                        </td>
                        <td className="row-delete-cell py-3 px-2 text-center no-print">
                          <button onClick={() => deleteBudgetRow(idx)} className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-coral transition p-1.5" title="삭제">
                            <i className="fa-solid fa-xmark"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-ocean-light/50 font-bold text-slate-800 border-t-2 border-ocean/20">
                    <tr>
                      <td className="py-4 px-4">총 합계 (KRW)</td>
                      <td className="py-4 px-4 text-right text-ocean text-base">{sumEst.toLocaleString()} 원</td>
                      <td className="py-4 px-4 text-right text-coral text-base">{sumAct.toLocaleString()} 원</td>
                      <td colSpan={3} className="py-4 px-4 text-xs text-slate-500 font-normal">
                        {diff >= 0 ? `예산 대비 잔액: +${diff.toLocaleString()} 원 (여유 👍)` : `예산 초과 금액: ${diff.toLocaleString()} 원`}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className="p-3 bg-slate-50/50 border-t border-slate-100 no-print">
                <button onClick={addBudgetRow} className="text-xs font-bold text-ocean hover:text-ocean-dark flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-ocean-light/50 transition">
                  <i className="fa-solid fa-plus"></i> 경비 항목 추가하기
                </button>
              </div>
            </div>
          </section>

          {/* 6. 버킷리스트 체크리스트 메모장 */}
          <section id="section-bucket" className="scroll-mt-20">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-lg">📌</span>
              <h2 className="font-cute text-2xl text-slate-800">5. 우리만의 버킷리스트 체크리스트</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card 1: Food */}
              <div className="bg-[#FFF9DB] rounded-3xl p-6 shadow-sm border border-amber-200/60 relative flex flex-col justify-between">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-amber-300/60 rounded-sm"></div>
                <div>
                  <h3 className="font-cute text-lg text-amber-900 mb-3 flex items-center gap-2 border-b border-amber-200/60 pb-2">
                    <span>🍽️</span> 꼭 가고 싶은 맛집 & 카페
                  </h3>
                  <ul className="space-y-2 mb-4">
                    {appData.bucket?.food?.map((item: any, iIdx: number) => (
                      <li key={iIdx} className="group flex items-center justify-between gap-2 py-1 px-1 rounded-lg hover:bg-amber-100/50 transition">
                        <label className="flex items-center gap-2.5 cursor-pointer flex-1 select-none">
                          <input 
                            type="checkbox" 
                            checked={item.checked} 
                            onChange={() => toggleBucketCheck('food', iIdx)} 
                            className="w-4 h-4 rounded accent-amber-600 cursor-pointer" 
                          />
                          <span className={`text-sm ${item.checked ? 'line-through text-slate-400' : 'text-slate-800'} transition`}>{item.text}</span>
                        </label>
                        <button onClick={() => deleteBucketItem('food', iIdx)} className="opacity-60 sm:opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 text-xs p-1 no-print" title="삭제">
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-amber-200/60 flex items-center gap-1 no-print">
                  <input 
                    type="text" 
                    value={newBucketInputs.food} 
                    onChange={(e) => setNewBucketInputs({ ...newBucketInputs, food: e.target.value })} 
                    placeholder="+ 맛집 추가..." 
                    onKeyDown={(e) => { if (e.key === 'Enter') addBucketItem('food'); }} 
                    className="w-full text-xs bg-white/80 px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-amber-500" 
                  />
                  <button onClick={() => addBucketItem('food')} className="px-2.5 py-2 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded-xl text-xs font-bold transition">추가</button>
                </div>
              </div>

              {/* Card 2: Activity */}
              <div className="bg-[#E6F7F8] rounded-3xl p-6 shadow-sm border border-cyan-200/60 relative flex flex-col justify-between">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-cyan-300/60 rounded-sm"></div>
                <div>
                  <h3 className="font-cute text-lg text-cyan-900 mb-3 flex items-center gap-2 border-b border-cyan-200/60 pb-2">
                    <span>🤿</span> 해보고 싶은 액티비티
                  </h3>
                  <ul className="space-y-2 mb-4">
                    {appData.bucket?.activity?.map((item: any, iIdx: number) => (
                      <li key={iIdx} className="group flex items-center justify-between gap-2 py-1 px-1 rounded-lg hover:bg-cyan-100/50 transition">
                        <label className="flex items-center gap-2.5 cursor-pointer flex-1 select-none">
                          <input 
                            type="checkbox" 
                            checked={item.checked} 
                            onChange={() => toggleBucketCheck('activity', iIdx)} 
                            className="w-4 h-4 rounded accent-cyan-600 cursor-pointer" 
                          />
                          <span className={`text-sm ${item.checked ? 'line-through text-slate-400' : 'text-slate-800'} transition`}>{item.text}</span>
                        </label>
                        <button onClick={() => deleteBucketItem('activity', iIdx)} className="opacity-60 sm:opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 text-xs p-1 no-print" title="삭제">
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-cyan-200/60 flex items-center gap-1 no-print">
                  <input 
                    type="text" 
                    value={newBucketInputs.activity} 
                    onChange={(e) => setNewBucketInputs({ ...newBucketInputs, activity: e.target.value })} 
                    placeholder="+ 액티비티 추가..." 
                    onKeyDown={(e) => { if (e.key === 'Enter') addBucketItem('activity'); }} 
                    className="w-full text-xs bg-white/80 px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-cyan-500" 
                  />
                  <button onClick={() => addBucketItem('activity')} className="px-2.5 py-2 bg-cyan-200 hover:bg-cyan-300 text-cyan-900 rounded-xl text-xs font-bold transition">추가</button>
                </div>
              </div>

              {/* Card 3: Shopping */}
              <div className="bg-[#FFF0ED] rounded-3xl p-6 shadow-sm border border-rose-200/60 relative flex flex-col justify-between">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-4 bg-rose-300/60 rounded-sm"></div>
                <div>
                  <h3 className="font-cute text-lg text-rose-900 mb-3 flex items-center gap-2 border-b border-rose-200/60 pb-2">
                    <span>🛍️</span> 쇼핑 & 기념품 리스트
                  </h3>
                  <ul className="space-y-2 mb-4">
                    {appData.bucket?.shopping?.map((item: any, iIdx: number) => (
                      <li key={iIdx} className="group flex items-center justify-between gap-2 py-1 px-1 rounded-lg hover:bg-rose-100/50 transition">
                        <label className="flex items-center gap-2.5 cursor-pointer flex-1 select-none">
                          <input 
                            type="checkbox" 
                            checked={item.checked} 
                            onChange={() => toggleBucketCheck('shopping', iIdx)} 
                            className="w-4 h-4 rounded accent-rose-600 cursor-pointer" 
                          />
                          <span className={`text-sm ${item.checked ? 'line-through text-slate-400' : 'text-slate-800'} transition`}>{item.text}</span>
                        </label>
                        <button onClick={() => deleteBucketItem('shopping', iIdx)} className="opacity-60 sm:opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-600 text-xs p-1 no-print" title="삭제">
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-rose-200/60 flex items-center gap-1 no-print">
                  <input 
                    type="text" 
                    value={newBucketInputs.shopping} 
                    onChange={(e) => setNewBucketInputs({ ...newBucketInputs, shopping: e.target.value })} 
                    placeholder="+ 쇼핑 항목 추가..." 
                    onKeyDown={(e) => { if (e.key === 'Enter') addBucketItem('shopping'); }} 
                    className="w-full text-xs bg-white/80 px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-rose-500" 
                  />
                  <button onClick={() => addBucketItem('shopping')} className="px-2.5 py-2 bg-rose-200 hover:bg-rose-300 text-rose-900 rounded-xl text-xs font-bold transition">추가</button>
                </div>
              </div>
            </div>
          </section>

        </main>

        <footer className="max-w-5xl mx-auto px-4 mt-16 pt-6 pb-8 border-t border-slate-200/60 text-center text-xs text-slate-400">
          <p>🌴 커플 여행 플래너 • 행복한 추억 가득한 여행 되세요! ❤️</p>
        </footer>

        <nav id="mobile-bottom-nav" className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] flex items-center justify-around px-1 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] no-print">
          <a href="#section-info" className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-600 hover:text-ocean active:bg-ocean-light/50 transition min-w-[56px]">
            <span className="text-base leading-none mb-1">✈️</span>
            <span className="text-[11px] font-bold">항공·숙소</span>
          </a>
          <a href="#section-schedule" className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-600 hover:text-ocean active:bg-ocean-light/50 transition min-w-[56px]">
            <span className="text-base leading-none mb-1">📅</span>
            <span className="text-[11px] font-bold">일정표</span>
          </a>
          <a href="#section-checklist" className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-600 hover:text-ocean active:bg-ocean-light/50 transition min-w-[56px]">
            <span className="text-base leading-none mb-1">🎒</span>
            <span className="text-[11px] font-bold">준비물</span>
          </a>
          <a href="#section-budget" className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-600 hover:text-ocean active:bg-ocean-light/50 transition min-w-[56px]">
            <span className="text-base leading-none mb-1">💰</span>
            <span className="text-[11px] font-bold">경비</span>
          </a>
          <a href="#section-bucket" className="flex flex-col items-center justify-center py-1 px-2 rounded-xl text-slate-600 hover:text-ocean active:bg-ocean-light/50 transition min-w-[56px]">
            <span className="text-base leading-none mb-1">📌</span>
            <span className="text-[11px] font-bold">메모</span>
          </a>
        </nav>

      </div>
    </div>
  );
}
