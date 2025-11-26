import image_efed367cf834579b11f56a2af6b6e29ec096a0a3 from 'figma:asset/efed367cf834579b11f56a2af6b6e29ec096a0a3.png';
import image_86e1f48b3cf841d8dcee933c9ae74f016814ae52 from 'figma:asset/86e1f48b3cf841d8dcee933c9ae74f016814ae52.png';
import image_658326de0d9dd423d4c32953668437c6dedf615c from 'figma:asset/658326de0d9dd423d4c32953668437c6dedf615c.png';
import image_30220926eaa54e1cf5b6fe88eba47461b91e64de from 'figma:asset/30220926eaa54e1cf5b6fe88eba47461b91e64de.png';
import image_10f6bb2b4646f8d2d6c8ea09f2fc6e784a1746f9 from 'figma:asset/10f6bb2b4646f8d2d6c8ea09f2fc6e784a1746f9.png';
import image_e886be23db389be4e8a41062561faeb9fe663850 from 'figma:asset/e886be23db389be4e8a41062561faeb9fe663850.png';
import image_87f03b485ad19bc14e16dff375d9ed72b5f9a8e8 from 'figma:asset/87f03b485ad19bc14e16dff375d9ed72b5f9a8e8.png';
import image_2a6202c80ab88f7b60e1c3b7077064d2e7fb0e4e from 'figma:asset/2a6202c80ab88f7b60e1c3b7077064d2e7fb0e4e.png';
import image_0a789a2b46177bc442cf3c597193e63ceb0a7e1a from 'figma:asset/0a789a2b46177bc442cf3c597193e63ceb0a7e1a.png';
import image_acfd0f4af978e135b58ae40974a956f14b7de4d7 from 'figma:asset/acfd0f4af978e135b58ae40974a956f14b7de4d7.png';
import image_d57b588ea272c7e1ff34e4ad947179422eda15bf from 'figma:asset/d57b588ea272c7e1ff34e4ad947179422eda15bf.png';
import image_cefd326af14d18e03848dda1f1adbdf880aa7955 from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_b2be476ce27bded6f74b6615cae5236844c71c03 from 'figma:asset/b2be476ce27bded6f74b6615cae5236844c71c03.png';
import image_3439c5783757572753cbcc4eac62b36548a29339 from 'figma:asset/3439c5783757572753cbcc4eac62b36548a29339.png';
// 각 종이/옵션별 독립적인 이미지 import - 하나를 바꾸면 그 하나만 변경됩니다
import image_premium_main from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_rendezvous_natural from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_bannuvo_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_arte_ultrawhite from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_armi_ultrawhite from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_tintoreto_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_blanc_cream from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_blanc_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_kendo_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_sunshine_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_shiroeco_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_prisma_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_munken_polar from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_daerae_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_graphica_natural from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_graphica_highwhite from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_graphica_classic from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_royal_silk from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_invercoat from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_artigen_white from 'figma:asset/cefd326af14d18e03848dda1f1adbdf880aa7955.png';
import image_standard_thumb from 'figma:asset/b2be476ce27bded6f74b6615cae5236844c71c03.png';
import image_art from 'figma:asset/1f4ed641ed782aae7e9135c5afa5219fd70b2453.png';
import image_snow from 'figma:asset/92e06b435edc12be9ab196c257e790a14c88eabc.png';
import image_white_mojo from 'figma:asset/3439c5783757572753cbcc4eac62b36548a29339.png';
import image_ivory_mojo from 'figma:asset/8deb740234f88e0b9b9cf5b15690f84ac54b32e0.png';
import image_main_card from 'figma:asset/c03e51c17314fa2108b1fbe7f09814141c85a63a.png';

import { useState, useMemo , useEffect,useRef} from 'react';
import { getPapers, YoollyPaper, buildPaperGroups, 
  getFinishingOptions,  buildFinishingGroups, FinishingGroup,
calculatePrice,PriceEstimate,CalculatePriceParams,submitOrder,
SubmitOrderParams
} from './yoollyApi';
import { CreditCard, FileText, Check, Calendar, Info, Upload, Download, FileCheck, Eye, Building2, AlertCircle, ChevronUp, Copy } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { ImageDetailModal } from './components/ImageDetailModal';
import { FinishingOptionSelector } from './components/FinishingOptionSelector';
import { Textarea } from './components/ui/textarea';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { RadioGroup, RadioGroupItem } from './components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Checkbox } from './components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './components/ui/dialog';
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogFooter, AlertDialogAction } from './components/ui/alert-dialog';

interface PaperOption {
  id: string;
  name: string;
  description: string;
  pricePerUnit: number;
  imageUrl: string;
  subOptions?: PaperSubOption[];
}

interface PaperSubOption {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  availableWeights: number[];
}

interface FinishingOption {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  subOptions?: FinishingSubOption[];
}

interface FinishingSubOption {
  id: string;
  name: string;
  imageUrl: string;
}

interface FinishingSelection {
  id: string; // unique id for this selection
  type: string; // 'lamination', 'foiling', 'rounded', 'embossing'
  side: string; // 'front', 'back', 'both'
  detail: string; // specific option id
}


const quantityOptions = [
  { value: '100', label: '100장' },
  { value: '200', label: '200장' },
  { value: '300', label: '300장' },
  { value: '500', label: '500장' },
  { value: '1000', label: '1000장' },
];

export default function App() {


  const [selectedPaper, setSelectedPaper] = useState<string>('standard');
  const [selectedPaperSubOption, setSelectedPaperSubOption] = useState<string>('');
  const [selectedPaperWeight, setSelectedPaperWeight] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('100');
  const [finishingSelections, setFinishingSelections] = useState<FinishingSelection[]>([]);
  const [printSide, setPrintSide] = useState<string>('double');
  const [printColor, setPrintColor] = useState<string>('color');
  const [cardSize, setCardSize] = useState<string>('90x50');
  const [customSize, setCustomSize] = useState<string>('');
  const [paperOther, setPaperOther] = useState<string>('');
  const [finishingOther, setFinishingOther] = useState<string>('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [additionalRequest, setAdditionalRequest] = useState<string>('');
  const [imageModal, setImageModal] = useState<{ isOpen: boolean; imageUrl: string; title: string; description?: string }>({
    isOpen: false,
    imageUrl: '',
    title: '',
    description: ''
  });



  // Yoolly API 데이터 로딩 상태
  //
  const [apiPapers, setApiPapers] = useState<YoollyPaper[] | null>(null);
  const [isLoadingPapers, setIsLoadingPapers] = useState(false);
  const [papersError, setPapersError] = useState<string | null>(null);
  
  // 종이 옵션 데이터
  const paperOptions: PaperOption[] = useMemo(() => {
    if (!apiPapers) return [];
    return buildPaperGroups(apiPapers);
  }, [apiPapers]);


  
  // 후가공 API 데이터
  const [apiFinishings, setApiFinishings] = useState<FinishingGroup[] | null>(null);
  const [isLoadingFinishings, setIsLoadingFinishings] = useState(false);
  const [finishingsError, setFinishingsError] = useState<string | null>(null);


  // 후가공 옵션 데이터
  const finishingOptions: FinishingOption[] = useMemo(() => {
    if (!apiFinishings) return [];
    return apiFinishings.map((group) => ({
      id: group.id,
      name: group.name,
      description: group.description,
      price: group.price,
      imageUrl: group.imageUrl,
      subOptions: group.subOptions.map((sub) => ({
        id: sub.id,
        name: sub.name,
        imageUrl: sub.imageUrl,
      })),
    }));
  }, [apiFinishings]);

  // 서버에서 계산된 견적
const [serverEstimate, setServerEstimate] = useState<PriceEstimate | null>(
  null
);

const [isLoadingServerEstimate, setIsLoadingServerEstimate] = useState(false);
const [serverEstimateError, setServerEstimateError] = useState<string | null>(null);


  console.log('paperOptions:', paperOptions);
  console.log('finishingOptions:', finishingOptions);
  console.log('serverEstimate:', serverEstimate);
  
  // 결제 다이얼로그
  const [paymentDialog, setPaymentDialog] = useState(false);
  const [depositorName, setDepositorName] = useState('');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [isSubmitCountdown, setIsSubmitCountdown] = useState(false);   // 5초 대기 중인지
  const submitTimeoutRef = useRef<number | null>(null);                // 타이머 id

  
  // 주문 제출 취소 컨트롤러
  const submitAbortController = useRef<AbortController | null>(null);

  // 주문 확인 다이얼로그
  const [orderConfirmDialog, setOrderConfirmDialog] = useState(false);
  
  // 개인정보 수집 동의
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  // 필수 항목 누락 알림
  const [missingFieldsDialog, setMissingFieldsDialog] = useState(false);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  
  // 주문자 정보
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    desiredDate: '',
    address: '',
    addressDetail: '',
  });
  
  // 모바일 견적창 토글
  const [isMobileEstimateOpen, setIsMobileEstimateOpen] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoadingPapers(true);
        const papers = await getPapers();
        setApiPapers(papers);
      } catch (err) {
        setPapersError('종이 목록을 불러오지 못했습니다.');
      } finally {
        setIsLoadingPapers(false);
      }
  
      try {
        setIsLoadingFinishings(true);
        const finishingOpts = await getFinishingOptions();
        const groups = buildFinishingGroups(finishingOpts);
        setApiFinishings(groups);
      } catch (err) {
        setFinishingsError('후가공 옵션을 불러오지 못했습니다.');
      } finally {
        setIsLoadingFinishings(false);
      }
    };
  
    fetchData();
  }, []);
  
  useEffect(() => {
    // 기타(직접 입력) 항목이 있으면 서버 계산 대신 "별도 견적"
    const hasOther = paperOther.trim() !== '' || finishingOther.trim() !== '';
    if (hasOther) {
      setServerEstimate(null);
      return;
    }
  
    // 종이/후가공 옵션이 아직 로딩 중이면 대기
    if (!paperOptions.length) return;
  
    const paper = paperOptions.find(p => p.id === selectedPaper);
    if (!paper) return;
  
    // 세부 종이 ID (없으면 첫 번째 서브옵션 사용)
    const paperType =
      selectedPaperSubOption ||
      paper.subOptions?.[0]?.id ||
      '';
  
    if (!paperType) return;
  
    const qty = parseInt(quantity || '0', 10);
    if (!qty || isNaN(qty)) return;
  
    // 후가공 선택을 API 포맷으로 변환
    const finishingParams = finishingSelections
      .filter(sel => sel.type && sel.detail)
      .map(sel => ({
        type: sel.type,
        side: sel.side as 'front' | 'back' | 'both',
        detail: sel.detail,
      }));
  
    const params: CalculatePriceParams = {
      cardSize: cardSize === 'custom' ? customSize : cardSize,
      paperType,
      quantity: qty,
      printSide: printSide as 'single' | 'double',
      printColor: printColor as 'color' | 'bw',
      finishing: finishingParams.length ? finishingParams : undefined,
    };
  
    // 디바운스: 300ms 동안 입력이 멈췄을 때만 서버 호출
    const timeoutId = window.setTimeout(async () => {
      try {
        setIsLoadingServerEstimate(true);
        setServerEstimateError(null);
        const data = await calculatePrice(params);
        console.log('서버 견적:', data);
        setServerEstimate(data.estimate);
      } catch (err) {
        console.error('calculate-price 실패:', err);
        setServerEstimateError('가격을 불러오지 못했습니다.');
        setServerEstimate(null);
      } finally {
        setIsLoadingServerEstimate(false);
      }
    }, 300);
  
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [
    paperOptions,
    selectedPaper,
    selectedPaperSubOption,
    quantity,
    printSide,
    printColor,
    cardSize,
    customSize,
    finishingSelections,
    paperOther,
    finishingOther,
  ]);

  // 실시간 견적 계산
  const estimate = useMemo(() => {
    const hasOther = paperOther.trim() !== '' || finishingOther.trim() !== '';
  
    // 기타 입력이 있으면 별도 견적 + 숫자는 0
    if (hasOther || !serverEstimate) {
      return {
        subtotal: 0,
        finishing: 0,
        total: 0,
        hasOther,
      };
    }
  
    // 서버에서 받은 값을 화면용으로 매핑
    return {
      subtotal: serverEstimate.paperCost,        // 기본 인쇄비
      finishing: serverEstimate.finishingCost,   // 후가공비
      total: serverEstimate.total,               // 총 금액
      hasOther,
    };
  }, [paperOther, finishingOther, serverEstimate]);

  const addFinishingOption = () => {
    const newId = `finishing-${Date.now()}`;
    setFinishingSelections(prev => [
      ...prev,
      { id: newId, type: '', side: '', detail: '' }
    ]);
  };

  const updateFinishingSelection = (id: string, field: 'type' | 'side' | 'detail', value: string) => {
    setFinishingSelections(prev =>
      prev.map(item => item.id === id ? { ...item, [field]: value } : item)
    );
  };

  const removeFinishingSelection = (id: string) => {
    setFinishingSelections(prev => prev.filter(item => item.id !== id));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files);
      setUploadedFiles(prev => [...prev, ...newFiles]);
      toast.success(`${newFiles.length}개의 파일이 업로드되었습니다.`);
    }
  };

  const handleFileRemove = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    toast.success('파일이 제거되었습니다.');
  };

  const handleTemplateDownload = (finishingType: string) => {
    toast.success(`${finishingType} 작업 파일 템플릿 다운로드가 시작됩니다.`);
    // 실제로는 파일 다운로드 로직 구현
  };

  const handleGuideDownload = (finishingType: string) => {
    toast.success(`${finishingType} 작업 파일 가이드 다운로드가 시작됩니다.`);
    // 실제로는 파일 다운로드 로직 구
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    // 필수 항목 체크
    const missing: string[] = [];
    
    if (!customerInfo.desiredDate) missing.push('제작 희망일자');
    if (!customerInfo.name) missing.push('이름');
    if (!customerInfo.phone) missing.push('연락처');
    if (!customerInfo.email) missing.push('이메일');
    if (!customerInfo.address) missing.push('배송 주소');
    if (uploadedFiles.length === 0) missing.push('파일 업로드');
    
    if (missing.length > 0) {
      setMissingFields(missing);
      setMissingFieldsDialog(true);
      return;
    }
    
    // 주문 확인 다이얼로그 열기
    setAgreedToTerms(false); // 동의 체크 초기화
    setOrderConfirmDialog(true);
  };
  
  const handleOrderConfirm = () => {
    // 주문 확인 후 결제 다이얼로그로 이동
    
    setOrderConfirmDialog(false);
    setPaymentDialog(true);
  };

  const handlePaymentCancel = () => {
    if (isSubmitCountdown && submitTimeoutRef.current !== null) {
      window.clearTimeout(submitTimeoutRef.current);
      submitTimeoutRef.current = null;
      setIsSubmitCountdown(false);
      toast.info('주문이 취소되었습니다.');
    }
    setPaymentDialog(false);
  };

  const handlePaymentSubmit = async () => {
    // 이미 대기/전송 중이면 무시
    if (isSubmitCountdown || isSubmittingOrder) return;

    if (!depositorName) {
      toast.error('입금자명을 입력해주세요.');
      return;
    }
  
    if (estimate.hasOther) {
      toast.error('기타 항목이 포함된 별도 견적은 자동 주문이 지원되지 않습니다.');
      return;
    }
  
    if (!serverEstimate) {
      toast.error('서버 견적을 불러오지 못했습니다. 옵션을 다시 확인해주세요.');
      return;
    }
  
    // 종이 타입 ID (가격 계산 때와 동일한 방식)
    const paper = paperOptions.find(p => p.id === selectedPaper);
    if (!paper) {
      toast.error('종이 옵션을 선택해주세요.');
      return;
    }
  
    const paperType =
      selectedPaperSubOption ||
      paper.subOptions?.[0]?.id ||
      '';
  
    if (!paperType) {
      toast.error('세부 종이 옵션을 선택해주세요.');
      return;
    }
  
    const qty = parseInt(quantity || '0', 10);
    if (!qty || isNaN(qty)) {
      toast.error('수량을 선택해주세요.');
      return;
    }
  
    if (!selectedPaperWeight) {
      toast.error('용지 평량(g수)을 선택해주세요.');
      return;
    }
  
    // 후가공 선택을 API 포맷으로 변환 (calculatePrice와 동일)
    const finishingParams = finishingSelections
      .filter(sel => sel.type && sel.detail)
      .map(sel => ({
        type: sel.type,
        side: sel.side as 'front' | 'back' | 'both',
        detail: sel.detail,
      }));
  
    const primaryFile = uploadedFiles[0]; // 첫 번째 파일만 전송 (필요하면 확장 가능)
  
    const submitParams: SubmitOrderParams = {
      // 고객 정보
      name: customerInfo.name,
      phone: customerInfo.phone,
      email: customerInfo.email,
      company: customerInfo.company || undefined,
      desiredDate: customerInfo.desiredDate,
      address: customerInfo.address,
      addressDetail: customerInfo.addressDetail || undefined,
  
      // 명함 옵션
      cardSize: cardSize === 'custom' ? customSize : cardSize,
      paperType,
      paperWeight: selectedPaperWeight,
      quantity: qty,
      printSide: printSide as 'single' | 'double',
      printColor: printColor as 'color' | 'bw',
      finishing: finishingParams.length ? finishingParams : undefined,
      otherRequests: additionalRequest || undefined,
  
      // 금액 / 결제
      totalAmount: serverEstimate.total, // 서버 계산 금액 그대로
      depositorName,
      privacyConsent: agreedToTerms,     // 동의 체크 결과
  
      // 파일
      designFile: primaryFile,
    };
  
    setIsSubmitCountdown(true);
    toast.message('주문 접수까지 5초 남았습니다.', {
      description: '5초 안에 취소를 누르면 주문이 접수되지 않습니다.',
    });

    
    submitTimeoutRef.current = window.setTimeout(async () => {
    setIsSubmitCountdown(false);
    setIsSubmittingOrder(true);

    try {
      const result = await submitOrder(submitParams);
      // ✅ 전송 시작 플래그
      
      if (result.status !== 'success') {
        toast.error(result.message || '주문 접수 중 오류가 발생했습니다.');
        return;
      }
  
      toast.success(
        result.orderId
          ? `주문이 접수되었습니다. 주문번호: ${result.orderId}`
          : '주문이 접수되었습니다.',
        { duration: 6000 },
      );
  
      // (선택) 파일 URL 로그
      if (result.fileUrl) {
        console.log('업로드된 파일 URL:', result.fileUrl);
      }
  
      // 폼 초기화 + 다이얼로그 닫기
      setPaymentDialog(false);
      setDepositorName('');
      setCustomerInfo({
        name: '',
        company: '',
        phone: '',
        email: '',
        desiredDate: '',
        address: '',
        addressDetail: '',
      });
      setPaperOther('');
      setFinishingOther('');
      setUploadedFiles([]);
      setAdditionalRequest('');
      setFinishingSelections([]);
    } catch (err) {
      if(err.name){
        console.log("submit-order aborted");
      }else{
      console.error('submit-order 실패:', err);
      toast.error('주문 제출 중 서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
      }
    }
    finally {
      setIsSubmittingOrder(false);             // ✅ 전송 완료 플래그
      submitAbortController.current = null;
    }
  }, 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 종이 목록 API 상태 표시 (임시 디버그용) */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* 왼쪽: 옵션 선택 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 타이틀과 설명 */}
            <div className="flex flex-col md:flex-row items-start gap-4">
              <h1 className="text-slate-900 text-[32px] font-bold leading-[32px]">
                명함
              </h1>
              <p className="text-slate-600 leading-[16px] text-left text-[13px] opacity-50 max-w-md">
                '옵셋', '디지털', '후가공' 등 복잡한 고민하지 마세요.<br className="hidden md:inline" />
                <span className="text-amber-600 font-medium">율리</span>가 최적의 설정으로 최적의 견적을 제공해 드리겠습니다.
              </p>
            </div>
            
            {/* 명함 사진 */}
            <div className="w-full">
              <ImageWithFallback 
                src={image_white_mojo}
                alt="명함 제작"
                className="w-full h-72 object-cover rounded-2xl shadow-xl ring-1 ring-slate-200 px-[-67px] py-[0px]"
              />
            </div>

            {/* 제작 희망일자 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Calendar className="w-5 h-5 text-amber-500" />
                  제작 희망일자
                </CardTitle>
                <CardDescription className="text-slate-600 font-[NanumSquare_Neo] md:text-[14px] text-[12px]">
                  제작 완료 희망일을 선택해주세요.<br /> 당일 출고까지도 율리가 최대한 맞춰보겠겠습니다.<br />
                  <span className="text-amber-600 font-medium">예상 출고일: 영업일 기준 3~5일</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="desiredDate">
                    희망 완성일 <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="desiredDate"
                    type="datetime-local"
                    value={customerInfo.desiredDate}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, desiredDate: e.target.value })
                    }
                    min={new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16)}
                    className="max-w-xs"
                  />
                  <p className="text-xs text-slate-500">
                  기한 내 제작이 어려울 경우, 별도 연락드릴게요!
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* 인쇄 면 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-slate-900">인쇄 방식</CardTitle>
                <CardDescription className="text-slate-600 text-[12px] md:text-[14px]">
                  명함의 인쇄 방식을 선택해주세요
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* 양면/단면 */}
                <div className="space-y-2">
                  <Label className="text-slate-700">양면 / 단면</Label>
                  <RadioGroup value={printSide} onValueChange={setPrintSide}>
                    <div className="grid grid-cols-2 gap-3">
                      <div
                        className={`flex items-center justify-center border-2 rounded-xl p-4 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                          printSide === 'double' ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                        }`}
                        onClick={() => setPrintSide('double')}
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="double" id="double" />
                          <Label htmlFor="double" className="cursor-pointer">
                            양면
                          </Label>
                        </div>
                      </div>
                      <div
                        className={`flex items-center justify-center border-2 rounded-xl p-4 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                          printSide === 'single' ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                        }`}
                        onClick={() => setPrintSide('single')}
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="single" id="single" />
                          <Label htmlFor="single" className="cursor-pointer">
                            단면
                          </Label>
                        </div>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* 컬러/흑백 */}
                <div className="space-y-2">
                  <Label className="text-slate-700">인쇄 색상</Label>
                  <RadioGroup value={printColor} onValueChange={setPrintColor}>
                    <div className="grid grid-cols-2 gap-3">
                      <div
                        className={`flex items-center justify-center border-2 rounded-xl p-4 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                          printColor === 'color' ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                        }`}
                        onClick={() => setPrintColor('color')}
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="color" id="color" />
                          <Label htmlFor="color" className="cursor-pointer">
                            컬러
                          </Label>
                        </div>
                      </div>
                      <div
                        className={`flex items-center justify-center border-2 rounded-xl p-4 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                          printColor === 'bw' ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                        }`}
                        onClick={() => setPrintColor('bw')}
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="bw" id="bw" />
                          <Label htmlFor="bw" className="cursor-pointer">
                            흑백
                          </Label>
                        </div>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>

            {/* 명함 사이즈 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-slate-900">사이즈</CardTitle>
                <CardDescription className="text-slate-600 text-[12px] md:text-[14px]">
                  표준 규격 또는 원하시는 크기를 선택해주세요
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={cardSize} onValueChange={setCardSize}>
                  <div className="grid grid-cols-3 gap-3">
                    <div
                      className={`flex items-center justify-center border-2 rounded-xl p-4 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                        cardSize === '90x50' ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                      }`}
                      onClick={() => setCardSize('90x50')}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <RadioGroupItem value="90x50" id="90x50" />
                        <Label htmlFor="90x50" className="cursor-pointer text-center">
                          90 × 50mm
                        </Label>
                        <span className="text-[14px] text-amber-600">(표준)</span>
                      </div>
                    </div>
                    <div
                      className={`flex items-center justify-center border-2 rounded-xl p-4 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                        cardSize === '86x53' ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                      }`}
                      onClick={() => setCardSize('86x53')}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <RadioGroupItem value="86x53" id="86x53" />
                        <Label htmlFor="86x53" className="cursor-pointer text-center">
                          86 × 53mm
                        </Label>
                      </div>
                    </div>
                    <div
                      className={`flex items-center justify-center border-2 rounded-xl p-4 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                        cardSize === 'custom' ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                      }`}
                      onClick={() => setCardSize('custom')}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <RadioGroupItem value="custom" id="custom" />
                        <Label htmlFor="custom" className="cursor-pointer text-center">
                          자체 규격
                        </Label>
                      </div>
                    </div>
                  </div>
                </RadioGroup>
                {cardSize === 'custom' && (
                  <div className="space-y-2 pt-2">
                    <Label htmlFor="customSize" className="text-slate-700">사이즈 입력</Label>
                    <Input
                      id="customSize"
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      placeholder="예: 90 × 50mm"
                      className="max-w-xs border-slate-200 focus:border-amber-400 focus:ring-amber-400"
                    />
                  </div>
                )}
                
                {/* 작업 파일 템플릿 다운로드 */}
                <div className="pt-4 border-t border-slate-200">
                  <Button
                    variant="outline"
                    className="w-full border-amber-400 text-amber-700 hover:bg-amber-50 hover:border-amber-500 hover:shadow-sm transition-all duration-200"
                    onClick={() => {
                      const size = cardSize === 'custom' ? customSize : cardSize;
                      toast.success(`${size} 작업 파일 템플릿 다운로드가 시작��니다.`);
                    }}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    작업 파일 템플릿 다운로드
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 종이 종류 선택 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <FileText className="w-5 h-5 text-amber-500" />
                  종이 종류
                </CardTitle>
                <CardDescription className="text-slate-600 text-[12px] md:text-[14px]">
                  명함의 느낌을 결정하는 가장 중요한 선택입니다
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={selectedPaper} onValueChange={setSelectedPaper}>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {paperOptions.map((paper) => (
                      <div
                        key={paper.id}
                        className={`flex flex-col border-2 rounded-xl p-2.5 hover:border-amber-400 transition-all duration-200 cursor-pointer ${
                          selectedPaper === paper.id ? 'border-amber-500 bg-amber-50 shadow-sm' : 'border-slate-200 hover:shadow-sm'
                        }`}
                        onClick={() => setSelectedPaper(paper.id)}
                      >
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <RadioGroupItem value={paper.id} id={paper.id} />
                          <Label htmlFor={paper.id} className="cursor-pointer text-xs font-medium leading-tight">
                            {paper.name}
                          </Label>
                        </div>
                        <ImageWithFallback 
                          src={paper.imageUrl}
                          alt={paper.name}
                          className="w-full h-20 rounded-lg object-cover mb-1.5 ring-1 ring-slate-200"
                        />
                        <p className="text-[12px] text-slate-500 leading-snug">
                          {paper.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
                
                {/* 세부 종이 선택 - 선택된 종이의 하위 옵���들 */}
                {paperOptions.find(p => p.id === selectedPaper)?.subOptions && paperOptions.find(p => p.id === selectedPaper)!.subOptions!.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <Label className="text-slate-700 font-medium">세부 종이 선택</Label>
                    <RadioGroup 
                      value={selectedPaperSubOption} 
                      onValueChange={(value) => {
                        setSelectedPaperSubOption(value);
                        setSelectedPaperWeight('');
                      }}
                    >
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {paperOptions.find(p => p.id === selectedPaper)!.subOptions!.map((subOption) => (
                          <div
                            key={subOption.id}
                            className={`flex flex-col border-2 rounded-lg p-3 transition-colors cursor-pointer ${
                              selectedPaperSubOption === subOption.id ? 'border-amber-500 bg-amber-50' : 'border-slate-200'
                            }`}
                            onClick={() => {
                              setSelectedPaperSubOption(subOption.id);
                              setSelectedPaperWeight('');
                            }}
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <RadioGroupItem value={subOption.id} id={`sub-${subOption.id}`} />
                              <Label htmlFor={`sub-${subOption.id}`} className="cursor-pointer text-xs truncate max-w-[100px]" title={subOption.name}>
                                {subOption.name}
                              </Label>
                            </div>
                            <ImageWithFallback
                              src={subOption.imageUrl}
                              alt={subOption.name}
                              className="w-full h-20 rounded object-cover mb-2"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full text-xs h-7"
                              onClick={(e) => {
                                e.stopPropagation();
                                setImageModal({ isOpen: true, imageUrl: subOption.imageUrl, title: subOption.name, description: subOption.description });
                              }}
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              자세히 보기
                            </Button>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                    
                    {/* 용지 평량(g수) 선택 */}
                    {selectedPaperSubOption && (
                      <div className="space-y-3 pt-3 border-t border-amber-200">
                        <div>
                          <Label className="flex items-center gap-2">
                            두께 선택 (용지 평량)
                            <span className="text-xs text-slate-500">*</span>
                          </Label>
                          <p className="text-[14px] text-slate-500 mt-1">
                            명함은 보통 <span className="text-amber-600 font-semibold">250g~300g</span>을 많이 사용합니다
                          </p>
                        </div>
                        <Select value={selectedPaperWeight} onValueChange={setSelectedPaperWeight}>
                          <SelectTrigger className="max-w-xs">
                            <SelectValue placeholder="g 수를 선택하세요" />
                          </SelectTrigger>
                          <SelectContent>
                            {paperOptions
                              .find(p => p.id === selectedPaper)
                              ?.subOptions?.find(s => s.id === selectedPaperSubOption)
                              ?.availableWeights.map((weight) => {
                                // 추천 두께 표시
                                const isRecommended = weight >= 250 && weight <= 300;
                                return (
                                  <SelectItem key={weight} value={weight.toString()}>
                                    {weight}g {isRecommended && <span className="text-amber-600">★ 추천</span>}
                                  </SelectItem>
                                );
                              })}
                          </SelectContent>
                        </Select>
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-[14px] text-slate-600">
                          <div className="space-y-1">
                            <p>• <span className="font-semibold">180g~200g:</span> 경제적이지만 다소 얇은 느낌</p>
                            <p>• <span className="font-semibold">250g~300g:</span> 명함으로 가장 적합한 두께 (추천)</p>
                            <p>• <span className="font-semibold">300g 이상:</span> 고급스럽고 묵직한 프리미엄 느낌</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="space-y-2 pt-4 border-t">
                  <Label htmlFor="paperOther" className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-amber-600" />
                    기타
                  </Label>
                  <Textarea
                    id="paperOther"
                    value={paperOther}
                    onChange={(e) => setPaperOther(e.target.value)}
                    placeholder="이 외에 원하시는 항목에 대해 기재해주세요."
                    className="min-h-[80px] text-[12px] md:text-[14px] placeholder:text-[12px] md:placeholder:text-[14px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* 인쇄 수량 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-slate-900">인쇄 수량</CardTitle>
                <CardDescription className="text-slate-600 text-[12px] md:text-[14px]">
                필요하신 명함 수량을 선택해주세요
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-slate-700">수량</Label>
                  <Select value={quantity} onValueChange={setQuantity}>
                    <SelectTrigger className="border-slate-200 focus:border-amber-400 focus:ring-amber-400">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {quantityOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* 후가공 옵션 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-slate-900">후가공 옵션</CardTitle>
                <CardDescription className="text-slate-600 text-[12px] md:text-[14px]">
                  명함에 특별함을 더하는 고급 옵션입니다 (옵션 여러 개 추가 가능)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* 선택된 후가공 옵션들 */}
                {finishingSelections.length > 0 && (
                  <FinishingOptionSelector
                    options={finishingOptions}
                    selections={finishingSelections}
                    onChange={setFinishingSelections}
                    onImageDetail={(imageUrl, title) => {
                      setImageModal({ isOpen: true, imageUrl, title });
                    }}
                  />
                )}

                {/* 후가공 옵션 추가 버튼 */}
                <Button
                  type="button"
                  variant="outline"
                  className="w-full border-2 border-dashed border-amber-400 text-amber-600 hover:bg-amber-50 hover:border-amber-500 py-6"
                  onClick={addFinishingOption}
                >
                  <span className="text-xl mr-2">+</span>
                  후가공 옵션 추가
                </Button>
                
                <div className="space-y-2 pt-4 border-t border-slate-200">
                  <Label htmlFor="finishingOther" className="flex items-center gap-2 text-slate-700">
                    <Info className="w-4 h-4 text-amber-500" />
                    기타
                  </Label>
                  <Textarea
                    id="finishingOther"
                    value={finishingOther}
                    onChange={(e) => setFinishingOther(e.target.value)}
                    placeholder="이 외에 원하시는 항목에 대해 기재해주세요."
                    className="min-h-[80px] border-slate-200 focus:border-amber-400 focus:ring-amber-400 text-[12px] md:text-[14px] placeholder:text-[12px] md:placeholder:text-[14px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* 파일 업로드 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Upload className="w-5 h-5 text-amber-500" />
                  파일 업로드
                </CardTitle>
                <CardDescription className="text-slate-600 text-[12px] md:text-[14px]">
                  디자인 파일 및 후가공 파일을 업로드해주세요 (AI, PSD, PDF, Zip 등)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="file-upload">
                    <div className="border-2 border-dashed border-amber-400 rounded-xl p-8 hover:border-amber-500 transition-all duration-200 cursor-pointer bg-amber-50/30 hover:bg-amber-50/50">
                      <div className="flex flex-col items-center gap-3">
                        <div className="p-3 bg-white rounded-full shadow-sm">
                          <Upload className="w-6 h-6 text-amber-500" />
                        </div>
                        <p className="text-[14px] text-slate-700 font-medium">
                          클릭하거나 파일을 드래그하여 업로드
                        </p>
                        <p className="text-[14px] text-slate-500">
                          여러 개의 파일은 압축 파일로 전송해주세요
                        </p>
                      </div>
                    </div>
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    accept=".ai,.psd,.pdf,.jpg,.jpeg,.png,.zip"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
                
                {/* 안내 사항 */}
                <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 border border-amber-200 rounded-xl p-4 space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="p-1.5 bg-white rounded-full shadow-sm">
                      <Info className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                    </div>
                    <div className="text-[14px] text-amber-900 space-y-1.5">
                      <p className="text-[12px]">• 재단 여백 3mm, 후가공 파일 등 모두 확인해주세요</p>
                      <p className="text-[12px]">• 어려운 점이 있다면 원본 파일을 보내주세요. <span className="text-amber-600 font-medium">율리</span>가 알아서 처리해드릴게요 💕</p>
                    </div>
                  </div>
                </div>

                {/* 업로드된 파일 목록 */}
                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-slate-700 font-medium">업로드된 파일 ({uploadedFiles.length})</Label>
                    <div className="space-y-2">
                      {uploadedFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <FileCheck className="w-4 h-4 text-amber-500 flex-shrink-0" />
                            <span className="text-[14px] text-slate-700 truncate font-medium">
                              {file.name}
                            </span>
                            <span className="text-[14px] text-slate-500 flex-shrink-0">
                              ({(file.size / 1024 / 1024).toFixed(2)}MB)
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleFileRemove(index)}
                            className="h-7 flex-shrink-0 text-slate-600 hover:text-red-600 hover:bg-red-50"
                          >
                            삭���
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* 추가 요청 사항 */}
                <div className="space-y-2 pt-4 border-t border-slate-200">
                  <Label htmlFor="additionalRequest" className="flex items-center gap-2 text-slate-700 font-medium">
                    <FileText className="w-4 h-4 text-amber-500" />
                    추가 요청 사항
                  </Label>
                  <Textarea
                    id="additionalRequest"
                    value={additionalRequest}
                    onChange={(e) => setAdditionalRequest(e.target.value)}
                    placeholder={"디자인 수정 요청, 특별한 요구사항 등을 자유롭게 작성해주세요.\n제조 및 후가공 관련된 내용 기입 시 추가 비용이 청구될 수 있습니다."}
                    className="min-h-[100px] border-slate-200 focus:border-amber-400 focus:ring-amber-400 text-[12px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* 주문자 정보 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-slate-900">주문자 정보</CardTitle>
                <CardDescription className="text-xs text-slate-500 lg:text-[14px]">
                  기입해주신 정보는 제작 및 배송을 위해서만 수집되며,<br className="lg:hidden" /> 출고 후 5일 이내 폐기합니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        이름 <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        value={customerInfo.name}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, name: e.target.value })
                        }
                        placeholder="홍길동" className="text-[14px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">회사명</Label>
                      <Input
                        id="company"
                        value={customerInfo.company}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, company: e.target.value })
                        }
                        placeholder="(주)회사명" className="text-[14px]"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        연락처 <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={customerInfo.phone}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, phone: e.target.value })
                        }
                        placeholder="010-1234-5678" className="text-[14px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        이메일 <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={customerInfo.email}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, email: e.target.value })
                        }
                        placeholder="example@email.com" className="text-[14px]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">
                      배송 주소 <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="address"
                      value={customerInfo.address}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, address: e.target.value })
                      }
                      placeholder="서울특별시 강남구 테헤란로 123" className="text-[14px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="addressDetail">
                      상세 주소
                    </Label>
                    <Input
                      id="addressDetail"
                      value={customerInfo.addressDetail}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, addressDetail: e.target.value })
                      }
                      placeholder="○○빌딩 3층 (선택사항)" className="text-[14px]"
                    />
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-2">
                    <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <p className="text-[12px] text-amber-900">
                      별도 견적 등의 내용은 기재해주신 연락처로 제공됩니다
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* 총 견적 및 제작 의뢰 */}
            <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {/* 총 견적 */}
                  <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 text-white rounded-xl p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-700/50">
                      <span className="text-slate-300 font-medium">총 견적</span>
                      <div className="text-right">
                        {!estimate.hasOther ? (
                          <>
                            <div className="text-2xl font-bold text-amber-400">
                              {estimate.total.toLocaleString()}원
                            </div>
                            <div className="text-slate-500 text-xs mt-1">
                              VAT 별도
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="text-xl font-bold text-amber-400">
                              별도 제공
                            </div>
                            <div className="text-slate-500 text-xs mt-1">
                              기타 항목 포함
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm text-slate-300">
                      <div className="flex justify-between">
                        <span>기본 인쇄</span>
                        <span>{estimate.subtotal.toLocaleString()}원</span>
                      </div>
                      {estimate.finishing > 0 && (
                        <div className="flex justify-between">
                          <span>후가공</span>
                          <span>{estimate.finishing.toLocaleString()}원</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 제작 의뢰 버튼 */}
                  <Button
                    onClick={() => handleSubmit()}
                    className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 hover:from-amber-500 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200 font-semibold"
                    size="lg"
                  >
                    제작 의뢰하기
                  </Button>

                  <div className="text-xs text-slate-500 space-y-1 bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
                      예상 출고일: 영업일 기준 3-5일
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
                      배송비는 별도 청구됩니다
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 오른쪽: 견적서 - 데스크탑에서만 표시 */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-[100px]">
              <Card className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 text-white border-slate-700 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="p-2 bg-amber-500/10 rounded-lg">
                      <CreditCard className="w-5 h-5 text-amber-400" />
                    </div>
                    <span>실시간 견적</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* 선택 요약 */}
                  <div className="space-y-3 pb-4 border-b border-slate-700/50">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[14px]">종이</span>
                      <span className="font-medium">
                        {paperOptions.find(p => p.id === selectedPaper)?.name}
                      </span>
                    </div>
                    {paperOther && (
                      <div className="text-[14px] text-amber-400 bg-amber-500/10 px-3 py-2 rounded-lg border border-amber-500/20">
                        기타: {paperOther}
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[14px]">수량</span>
                      <span className="font-medium">{parseInt(quantity).toLocaleString()}장</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[14px]">인쇄면</span>
                      <span className="font-medium">{printSide === 'double' ? '양면' : '단면'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[14px]">인쇄 색상</span>
                      <span className="font-medium">{printColor === 'color' ? '컬러' : '흑백'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-[14px]">명함 크기</span>
                      <span className="font-medium">{cardSize === 'custom' ? customSize : cardSize + 'mm'}</span>
                    </div>
                    {finishingSelections.length > 0 && (
                      <div>
                        <div className="text-slate-400 text-[14px] mb-2">후가공</div>
                        <div className="space-y-1.5">
                          {finishingSelections.map((selection) => {
                            const option = finishingOptions.find(f => f.id === selection.type);
                            const subOpt = option?.subOptions?.find(s => s.id === selection.detail);
                            const sideText = selection.side === 'front' ? '앞면' : selection.side === 'back' ? '뒷면' : '양면';
                            return (
                              <div key={selection.id} className="flex items-start gap-2 text-[14px]">
                                <div className="p-0.5 bg-amber-500/10 rounded mt-0.5">
                                  <Check className="w-3 h-3 text-amber-400" />
                                </div>
                                <div className="flex-1">
                                  <span className="font-medium">{option?.name}</span>
                                  {selection.side && <span className="text-slate-400 text-[14px] ml-1">({sideText})</span>}
                                  {subOpt && <div className="text-[14px] text-slate-400 mt-0.5">{subOpt.name}</div>}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    {finishingOther && (
                      <div className="text-[14px] text-amber-400 bg-amber-500/10 px-3 py-2 rounded-lg border border-amber-500/20">
                        기타: {finishingOther}
                      </div>
                    )}
                  </div>

                  {/* 가격 계산 */}
                  <div className="space-y-3">
                    {!estimate.hasOther ? (
                      <>
                        <div className="flex justify-between text-slate-300 text-sm">
                          <span>기본 인쇄</span>
                          <span>{estimate.subtotal.toLocaleString()}원</span>
                        </div>
                        {estimate.finishing > 0 && (
                          <div className="flex justify-between text-slate-300 text-sm">
                            <span>후가공</span>
                            <span>{estimate.finishing.toLocaleString()}원</span>
                          </div>
                        )}
                        <div className="pt-4 border-t border-slate-700/50">
                          <div className="flex justify-between items-baseline">
                            <span className="text-slate-300">총 견적</span>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-amber-400">
                                {estimate.total.toLocaleString()}원
                              </div>
                              <div className="text-slate-500 text-xs mt-1">
                                VAT 별도
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-between text-slate-300 text-sm">
                          <span>기본 인쇄</span>
                          <span>{estimate.subtotal.toLocaleString()}원</span>
                        </div>
                        {estimate.finishing > 0 && (
                          <div className="flex justify-between text-slate-300 text-sm">
                            <span>후가공</span>
                            <span>{estimate.finishing.toLocaleString()}원</span>
                          </div>
                        )}
                        <div className="pt-4 border-t border-slate-700/50">
                          <div className="flex justify-between items-baseline">
                            <span className="text-slate-300">총 견적</span>
                            <div className="text-right">
                              <div className="text-xl font-bold text-amber-400">
                                별도 제공
                              </div>
                              <div className="text-slate-500 text-xs mt-1">
                                기타 항목 포함
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* 제작 의뢰 버튼 */}
                  <Button
                    onClick={handleSubmit}
                    className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 hover:from-amber-500 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200 font-semibold"
                    size="lg"
                  >
                    제작 의뢰하기
                  </Button>

                  <div className="text-xs text-slate-400 space-y-1.5 bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                    <p className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
                      예상 출고일: 영업일 기준 3-5일
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
                      배송비: 무료 (전국)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      {/* 모바일 전용 하단 견적창 토글 버튼 */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[100]">
        {/* 토글 버튼 - 항상 보이는 버튼 */}
        <button
          onClick={() => setIsMobileEstimateOpen(!isMobileEstimateOpen)}
          className="w-full bg-white text-slate-900 py-4 px-4 flex items-center justify-center gap-2 font-semibold shadow-[0_-4px_12px_rgba(0,0,0,0.15)] relative z-[101]"
        >
          <ChevronUp className={`w-5 h-5 transition-transform duration-300 ${isMobileEstimateOpen ? 'rotate-180' : ''}`} />
          <span>{isMobileEstimateOpen ? '견적 닫기' : '실시간 견적확인하기'}</span>
          {!isMobileEstimateOpen && !estimate.hasOther && (
            <span className="ml-2 font-bold text-amber-600">{estimate.total.toLocaleString()}원</span>
          )}
        </button>
        
        {/* 견적창 */}
        <div 
          className={`absolute bottom-full left-0 right-0 bg-white border-t border-slate-200 shadow-2xl transition-transform duration-300 ${
            isMobileEstimateOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="max-h-[70vh] overflow-y-auto">
            <div className="p-4 space-y-4">
              {/* 헤더 */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-amber-500/10 rounded-lg">
                    <CreditCard className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="font-semibold text-slate-900">실시간 견적</span>
                </div>
                <button
                  onClick={() => setIsMobileEstimateOpen(false)}
                  className="text-slate-600 hover:text-slate-900"
                >
                  <ChevronUp className="w-6 h-6" />
                </button>
              </div>

              {/* 선택 요약 */}
              <div className="space-y-3 pb-4 border-b border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 text-[12px]">종이</span>
                  <span className="font-medium text-[14px] text-slate-900">
                    {paperOptions.find(p => p.id === selectedPaper)?.name}
                  </span>
                </div>
                {paperOther && (
                  <div className="text-[12px] text-amber-700 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200">
                    기타: {paperOther}
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 text-[12px]">수량</span>
                  <span className="font-medium text-[14px] text-slate-900">{parseInt(quantity).toLocaleString()}장</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 text-[12px]">인쇄면</span>
                  <span className="font-medium text-[14px] text-slate-900">{printSide === 'double' ? '양면' : '단면'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 text-[12px]">인쇄 색상</span>
                  <span className="font-medium text-[14px] text-slate-900">{printColor === 'color' ? '컬러' : '흑백'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 text-[12px]">명함 크기</span>
                  <span className="font-medium text-[14px] text-slate-900">{cardSize === 'custom' ? customSize : cardSize + 'mm'}</span>
                </div>
                {finishingSelections.length > 0 && (
                  <div>
                    <div className="text-slate-600 text-[12px] mb-2">후가공</div>
                    <div className="space-y-1.5">
                      {finishingSelections.map((selection) => {
                        const option = finishingOptions.find(f => f.id === selection.type);
                        const subOpt = option?.subOptions?.find(s => s.id === selection.detail);
                        const sideText = selection.side === 'front' ? '앞면' : selection.side === 'back' ? '뒷면' : '양면';
                        return (
                          <div key={selection.id} className="flex items-start gap-2 text-[12px]">
                            <div className="p-0.5 bg-amber-500/10 rounded mt-0.5">
                              <Check className="w-3 h-3 text-amber-600" />
                            </div>
                            <div className="flex-1">
                              <span className="font-medium text-slate-900">{option?.name}</span>
                              {selection.side && <span className="text-slate-600 text-[12px] ml-1">({sideText})</span>}
                              {subOpt && <div className="text-[12px] text-slate-600 mt-0.5">{subOpt.name}</div>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                {finishingOther && (
                  <div className="text-[12px] text-amber-700 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200">
                    기타: {finishingOther}
                  </div>
                )}
              </div>

              {/* 가격 계산 */}
              <div className="space-y-3">
                {!estimate.hasOther ? (
                  <>
                    <div className="flex justify-between text-slate-600 text-[12px]">
                      <span>기본 인쇄</span>
                      <span>{estimate.subtotal.toLocaleString()}원</span>
                    </div>
                    {estimate.finishing > 0 && (
                      <div className="flex justify-between text-slate-600 text-[12px]">
                        <span>후가공</span>
                        <span>{estimate.finishing.toLocaleString()}원</span>
                      </div>
                    )}
                    <div className="pt-3 border-t border-slate-200">
                      <div className="flex justify-between items-baseline">
                        <span className="text-slate-700 text-[14px]">총 견적</span>
                        <div className="text-right">
                          <div className="text-xl font-bold text-amber-600">
                            {estimate.total.toLocaleString()}원
                          </div>
                          <div className="text-slate-500 text-[10px] mt-1">
                            VAT 별도
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between text-slate-600 text-[12px]">
                      <span>기본 인쇄</span>
                      <span>{estimate.subtotal.toLocaleString()}원</span>
                    </div>
                    {estimate.finishing > 0 && (
                      <div className="flex justify-between text-slate-600 text-[12px]">
                        <span>후가공</span>
                        <span>{estimate.finishing.toLocaleString()}원</span>
                      </div>
                    )}
                    <div className="pt-3 border-t border-slate-200">
                      <div className="flex justify-between items-baseline">
                        <span className="text-slate-700 text-[14px]">총 견적</span>
                        <div className="text-right">
                          <div className="text-lg font-bold text-amber-600">
                            별도 제공
                          </div>
                          <div className="text-slate-500 text-[10px] mt-1">
                            기타 항목 포함
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* 제작 의뢰 버튼 */}
              <Button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 hover:from-amber-500 hover:to-amber-600 shadow-lg hover:shadow-xl transition-all duration-200 font-semibold"
                size="lg"
              >
                제작 의뢰하기
              </Button>

              <div className="text-[10px] text-slate-600 space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <p className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-amber-600 rounded-full"></span>
                  예상 출고일: 영업일 기준 3-5일
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-amber-600 rounded-full"></span>
                  배송비: 무료 (전국)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 이미지 상세보기 모달 */}
      <ImageDetailModal
        isOpen={imageModal.isOpen}
        onClose={() => setImageModal({ isOpen: false, imageUrl: '', title: '', description: '' })}
        imageUrl={imageModal.imageUrl}
        title={imageModal.title}
        description={imageModal.description}
      />
      
      {/* 주문 확인 다이얼로그 */}
      <Dialog open={orderConfirmDialog} onOpenChange={setOrderConfirmDialog}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto z-[110]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-amber-600" />
              주문 내용 확인
            </DialogTitle>
            <DialogDescription>
              아래 내용을 확인하시고 제작을 진행해주세요.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* 주문자 정보 */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">주문자 정보</h3>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">이름</span>
                  <span className="font-medium">{customerInfo.name}</span>
                </div>
                {customerInfo.company && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">회사명</span>
                    <span className="font-medium">{customerInfo.company}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-600">연락처</span>
                  <span className="font-medium">{customerInfo.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">이메일</span>
                  <span className="font-medium">{customerInfo.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">제작 희망일</span>
                  <span className="font-medium">{customerInfo.desiredDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">배송 주소</span>
                  <span className="font-medium text-right">{customerInfo.address} {customerInfo.addressDetail}</span>
                </div>
              </div>
            </div>

            {/* 제작 옵션 */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">제작 옵션</h3>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">종이</span>
                  <span className="font-medium">{paperOptions.find(p => p.id === selectedPaper)?.name}</span>
                </div>
                {selectedPaperSubOption && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">종이 종류</span>
                    <span className="font-medium">
                      {paperOptions
                        .find(p => p.id === selectedPaper)
                        ?.subOptions?.find(s => s.id === selectedPaperSubOption)?.name}
                    </span>
                  </div>
                )}
                {selectedPaperWeight && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">평량</span>
                    <span className="font-medium">{selectedPaperWeight}g</span>
                  </div>
                )}
                {paperOther && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">기타 종이</span>
                    <span className="font-medium">{paperOther}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-600">수량</span>
                  <span className="font-medium">{parseInt(quantity).toLocaleString()}장</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">인쇄면</span>
                  <span className="font-medium">{printSide === 'double' ? '양면' : '단면'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">인쇄 색상</span>
                  <span className="font-medium">{printColor === 'color' ? '컬러' : '흑백'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">명함 크기</span>
                  <span className="font-medium">{cardSize === 'custom' ? customSize : cardSize + 'mm'}</span>
                </div>
                {finishingSelections.length > 0 && (
                  <div>
                    <div className="text-slate-600 mb-1">후가공</div>
                    <div className="space-y-1">
                      {finishingSelections.map((selection) => {
                        const option = finishingOptions.find(f => f.id === selection.type);
                        const subOpt = option?.subOptions?.find(s => s.id === selection.detail);
                        const sideText = selection.side === 'front' ? '앞면' : selection.side === 'back' ? '뒷면' : '양면';
                        return (
                          <div key={selection.id} className="flex items-center gap-2 ml-4">
                            <Check className="w-3 h-3 text-amber-600" />
                            <span className="font-medium">
                              {option?.name} ({sideText})
                              {subOpt && ` - ${subOpt.name}`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                {finishingOther && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">기타 후가공</span>
                    <span className="font-medium">{finishingOther}</span>
                  </div>
                )}
              </div>
            </div>

            {/* 견적 금액 */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">견적 금액</h3>
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-lg p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">기본 인쇄</span>
                    <span className="font-medium">{estimate.subtotal.toLocaleString()}원</span>
                  </div>
                  {estimate.finishing > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">후가공</span>
                      <span className="font-medium">{estimate.finishing.toLocaleString()}원</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-amber-300">
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-slate-900">총 금액</span>
                      <div className="text-right">
                        {!estimate.hasOther ? (
                          <>
                            <div className="text-xl font-bold text-amber-600">
                              {Math.round(estimate.total * 1.1).toLocaleString()}원
                            </div>
                            <div className="text-xs text-slate-500 mt-1">
                              VAT 10% 포함
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="text-lg font-bold text-amber-600">
                              별도 제공
                            </div>
                            <div className="text-xs text-slate-500 mt-1">
                              기타 항목 포함
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {additionalRequest && (
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-900">추가 요청 사항</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm">
                  <p className="text-slate-700 whitespace-pre-wrap">{additionalRequest}</p>
                </div>
              </div>
            )}
          </div>

          {/* 동의 체크박스 */}
          <div className="flex items-start gap-3 py-3 px-1">
            <Checkbox 
              id="terms-agreement"
              checked={agreedToTerms}
              onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
              className="mt-0.5"
            />
            <label 
              htmlFor="terms-agreement" 
              className="text-sm text-slate-700 leading-relaxed cursor-pointer"
            >
              위 내용대로 제작하는 것을 인지하였고, 제작 및 출고를 위한 개인정보 수집에 동의합니다.
            </label>
          </div>

          <DialogFooter className="gap-2">
            <Button
            type="button"
            variant="outline"
            onClick={handlePaymentCancel}
            >
              취소
            </Button>
            <Button
              onClick={handleOrderConfirm}
              disabled={!agreedToTerms}
              className="bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900 hover:from-amber-500 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              이대로 제작하기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 필수 항목 누락 알림 다이얼로그 */}
      <AlertDialog open={missingFieldsDialog} onOpenChange={setMissingFieldsDialog}>
        <AlertDialogContent className="z-[110]">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              필수 항목을 입력해주세요
            </AlertDialogTitle>
            <AlertDialogDescription>
              다음 항목을 입력하지 않으셨습니다:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <ul className="space-y-2">
              {missingFields.map((field, index) => (
                <li key={index} className="flex items-center gap-2 text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span className="font-semibold">{field}</span>
                </li>
              ))}
            </ul>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction className="bg-amber-400 text-slate-900 hover:bg-amber-500">
              확인
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 결제 다이얼로그 */}
      <Dialog open={paymentDialog} onOpenChange={setPaymentDialog}>
        <DialogContent className="sm:max-w-[500px] z-[110]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-600" />
              결제 정보
            </DialogTitle>
            <DialogDescription>
              아래 계좌로 입금해 주시면 입금 완료 확인 후 제작이 진행됩니다.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* 결제 금액 */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-slate-600">결제 금액</span>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-amber-600">
                      {estimate.hasOther ? '별도 견적' : `${Math.round(estimate.total * 1.1).toLocaleString()}원`}
                    </div>
                    {!estimate.hasOther && (
                      <div className="text-xs text-slate-500 mt-1">
                        VAT 10% 포함
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 입금 계좌 정보 */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold">입금 계좌</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    const text = '국민은행 464837-01-011623 김수민(옐로우삭스)';
                    
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(text)
                        .then(() => {
                          toast.success('클립보드에 복사되었습니다', { duration: 5000 });
                        })
                        .catch(() => {
                          const textarea = document.createElement('textarea');
                          textarea.value = text;
                          textarea.style.position = 'fixed';
                          textarea.style.top = '0';
                          textarea.style.left = '0';
                          textarea.style.width = '1px';
                          textarea.style.height = '1px';
                          document.body.appendChild(textarea);
                          textarea.focus();
                          textarea.select();
                          const success = document.execCommand('copy');
                          document.body.removeChild(textarea);
                          if (success) {
                            toast.success('클립보드에 복사되었습니다', { duration: 5000 });
                          } else {
                            toast.error('복사에 실패했습니다', { duration: 5000 });
                          }
                        });
                    } else {
                      const textarea = document.createElement('textarea');
                      textarea.value = text;
                      textarea.style.position = 'fixed';
                      textarea.style.top = '0';
                      textarea.style.left = '0';
                      textarea.style.width = '1px';
                      textarea.style.height = '1px';
                      document.body.appendChild(textarea);
                      textarea.focus();
                      textarea.select();
                      const success = document.execCommand('copy');
                      document.body.removeChild(textarea);
                      if (success) {
                        toast.success('클립보드에 복사되었습니다', { duration: 5000 });
                      } else {
                        toast.error('복사에 실패했습니다', { duration: 5000 });
                      }
                    }
                  }}
                  className="h-8 text-xs"
                >
                  <Copy className="w-3 h-3 mr-1" />
                  복사
                </Button>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">은행명</span>
                  <span className="font-semibold">국민은행</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">계좌번호</span>
                  <span className="font-semibold">464837-01-011623</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">예금주</span>
                  <span className="font-semibold">김수민(옐로우삭스)</span>
                </div>
              </div>
            </div>

            {/* 입금자명 입력 */}
            <div className="space-y-2">
              <Label htmlFor="depositorName">
                입금자명 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="depositorName"
                value={depositorName}
                onChange={(e) => setDepositorName(e.target.value)}
                placeholder="홍길동"
              />
              <p className="text-xs text-slate-500">
                입금자명이 주문자명과 다른 경우 반드시 입력해주세요
              </p>
            </div>

            {/* 안내 문구 */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-blue-900">
                입금 완료 확인 후 제작이 진행됩니다.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handlePaymentCancel}
            >
              취소
            </Button>
            <Button
              type="button"
              onClick={handlePaymentSubmit}
              disabled={isSubmitCountdown || isSubmittingOrder}  // ✅ 대기/전송 중 비활성화
              className="bg-amber-400 text-slate-900 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
              {isSubmittingOrder ? '제작 요청 중...' : isSubmitCountdown? '제작 요청 중' : '제작하기'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Toaster />
    </div>
  );
}
