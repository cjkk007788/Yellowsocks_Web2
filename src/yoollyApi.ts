// 율리 명함 제작 시스템 API 모듈

// 가격 관련 API 서버 (get-papers, get-finishing-options, calculate-price)
export const PRICE_API_BASE =
  'https://script.google.com/macros/s/AKfycbx4USq8kM8a4RdVBZ4sQR1R0dgVpP882RgU8dwL9lmrQooQ5VFScTNLPnzjqDqSr26f/exec';

// 주문 처리 API 서버 (submit-order) – 나중에 쓸 예정
export const ORDER_API_BASE =
  'https://script.google.com/macros/s/AKfycbx5hmxWDfztnP_guWrdG6ZspXhuTKsUxCGcvKX1di5863fHJpah7rcte8HepUpe6qY/exec';

// API 스펙 기준 종이 타입
// API 스펙 기준 종이 타입
export interface YoollyPaper {
    id: string;          // 종이 ID (예: "art")
    name: string;        // 종이 이름 (예: "아트지")
    category: string;    // 카테고리 (예: "프리미엄지")
    type: string;        // 타입 (예: "고급지")
    description?: string;
    imageUrl?: string;
    thumbnailUrl?: string;
    weights?: number[];
}

interface GetPapersResponse {
  status: string;
  timestamp?: string;
  papers?: YoollyPaper[];
}

/**
 * 종이 목록 조회
 * - GET ?action=get-papers
 * - 사용 가능한 모든 종이 정보를 배열로 반환
 */
export async function getPapers(): Promise<YoollyPaper[]> {
  const res = await fetch(`${PRICE_API_BASE}?action=get-papers`);

  if (!res.ok) {
    throw new Error(`get-papers failed: HTTP ${res.status}`);
  }

  const data = (await res.json()) as GetPapersResponse;

  if (!data || !Array.isArray(data.papers)) {
    console.error('get-papers: unexpected response shape', data);
    return [];
  }

  return data.papers;
}

export interface PaperGroup {
    id: string;   // 카테고리 ID (예: "스탠다드")
    name: string; // 카테고리 이름
    description: string;
    pricePerUnit: number;
    imageUrl: string;
    subOptions: {
      id: string;
      name: string;
      imageUrl: string;
      description: string;
      availableWeights: number[];
    }[];
  }
  
  /**
   * YoollyPaper[] → 카테고리별 PaperGroup[] 으로 변환
   * - category 기준으로 그룹을 만들고
   * - 각 그룹 안에 종이를 subOptions 로 넣어준다
   */

// "250300" 같은 붙은 숫자를 [250, 300] 으로 풀어주는 유틸
function normalizeWeights(raw?: number[]): number[] {
    if (!raw || raw.length === 0) return [];
  
    const result: number[] = [];
  
    for (const w of raw) {
      // 원래처럼 이미 정상 값(3자리 이하)이면 그대로 사용
      if (w < 1000) {
        result.push(w);
        continue;
      }
  
      const s = String(w);
      // 길이가 3의 배수가 아니면 그냥 한 값으로 취급
      if (s.length % 3 !== 0) {
        result.push(w);
        continue;
      }
  
      // 3글자씩 잘라서 숫자로 변환
      for (let i = 0; i < s.length; i += 3) {
        const chunk = parseInt(s.slice(i, i + 3), 10);
        if (!isNaN(chunk)) {
          result.push(chunk);
        }
      }
    }
  
    return result;
  }

  export function buildPaperGroups(papers: YoollyPaper[]): PaperGroup[] {
    const groups = new Map<string, PaperGroup>();
  
    for (const paper of papers) {
      const categoryId = paper.category;
  
      // 그룹이 없으면 새로 생성
      if (!groups.has(categoryId)) {
        groups.set(categoryId, {
          id: categoryId,
          name: categoryId,
          description: `${categoryId} 카테고리`,
          // 썸네일 > 이미지 > 빈 문자열 순으로 사용
          imageUrl: paper.thumbnailUrl || paper.imageUrl || '',
          // TODO: 필요하면 카테고리별 기본 단가 로직을 나중에 넣기
          pricePerUnit: 100,
          subOptions: [],
        });
      }

      const normalizedWeights = normalizeWeights(paper.weights);
      const group = groups.get(categoryId)!;
  
      group.subOptions.push({
        id: paper.id,
        name: paper.name,
        imageUrl: paper.thumbnailUrl || paper.imageUrl || group.imageUrl,
        description: paper.description ?? '',
        availableWeights: normalizeWeights(paper.weights ?? []),
      });
    }
  
    return Array.from(groups.values());
  }



  // -------------------- 후가공 옵션 API --------------------

// API에서 내려오는 후가공 서브옵션 타입
export interface YoollyFinishingSubOption {
    id: string;            // 예: "matte"
    name: string;          // 예: "무광코팅"
    description?: string;  // 설명
    imageUrl?: string;     // 이미지 URL
  }
  
  // API에서 내려오는 후가공 옵션 타입
  export interface YoollyFinishingOption {
    id: string;                          // 예: "lamination"
    name: string;                        // 예: "코팅"
    description?: string;                // (스펙에는 없을 수도 있음)
    price?: number;                      // 기본 가격 (API에서 내려오면 사용)
    subOptions?: YoollyFinishingSubOption[];
  }
  
  interface GetFinishingOptionsResponse {
    status: string;
    timestamp?: string;
    finishingOptions?: YoollyFinishingOption[];
  }
  
  /**
   * 후가공 옵션 조회
   * - GET ?action=get-finishing-options
   * - 사용 가능한 모든 후가공 옵션 + 서브옵션을 배열로 반환
   */
  export async function getFinishingOptions(): Promise<YoollyFinishingOption[]> {
    const res = await fetch(`${PRICE_API_BASE}?action=get-finishing-options`);
  
    if (!res.ok) {
      throw new Error(`get-finishing-options failed: HTTP ${res.status}`);
    }
  
    const data = (await res.json()) as GetFinishingOptionsResponse;
  
    if (!data || !Array.isArray(data.finishingOptions)) {
      console.error('get-finishing-options: unexpected response shape', data);
      return [];
    }
  
    return data.finishingOptions;
  }

  // App.tsx의 FinishingOption 구조와 비슷한 형태
export interface FinishingGroup {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    subOptions: {
      id: string;
      name: string;
      imageUrl: string;
      description: string;
    }[];
  }
  
  // 기존 하드코딩 가격과 맞추기 위한 기본 가격 맵
  const DEFAULT_FINISHING_PRICE: Record<string, number> = {
    lamination: 15000,  // 코팅
    foiling: 30000,     // 박
    rounded: 8000,      // 귀도리
    embossing: 25000,   // 형압
  };
  
  /**
   * YoollyFinishingOption[] → FinishingGroup[] 으로 변환
   * - App.tsx에서 기존 finishingOptions 대신 이 결과를 쓰면 됨
   */
  export function buildFinishingGroups(
    options: YoollyFinishingOption[],
  ): FinishingGroup[] {
    return options.map((opt) => {
      const baseImage = opt.subOptions?.[0]?.imageUrl ?? '';
      const price =
      typeof opt.price === 'number'
        ? opt.price                         // ✅ API에서 가격이 오면 이 값 사용
        : DEFAULT_FINISHING_PRICE[opt.id] ?? 0; // ❗ 안 오면 예전 기본값/0 사용

        return {
            id: opt.id,
            name: opt.name,
            description: opt.description ?? `${opt.name} 옵션`,
            price,                       // ✅ 여기서 위에서 계산한 price 사용
            imageUrl: baseImage,
            subOptions:
              opt.subOptions?.map((sub) => ({
                id: sub.id,
                name: sub.name,
                imageUrl: sub.imageUrl ?? baseImage,
                description: sub.description ?? '',
              })) ?? [],
          };
    });
  }





  // -------------------- 가격 계산 API --------------------

export type PrintSide = 'single' | 'double';
export type PrintColor = 'color' | 'bw';

// App.tsx 쪽에서 넘겨줄 때 사용할 파라미터 타입
export interface FinishingSelectionParam {
  type: string;              // 예: "lamination"
  side: 'front' | 'back' | 'both';
  detail: string;            // 예: "matte"
}

export interface CalculatePriceParams {
  cardSize: string;          // 예: "90x50"
  paperType: string;         // 예: "art"
  quantity: number;          // 예: 200
  printSide: PrintSide;      // "single" | "double"
  printColor: PrintColor;    // "color" | "bw"
  finishing?: FinishingSelectionParam[]; // 선택: 후가공 옵션 배열
}

// API 응답 타입
export interface PriceEstimate {
  paperCost: number;
  finishingCost: number;
  subtotal: number;
  margin: number;
  fee: number;
  total: number;
}

export interface PriceBreakdownFinishingItem {
  name: string;
  cost: number;
}

export interface PriceBreakdown {
  paperType: string;
  basePrintCost: number;
  finishing?: PriceBreakdownFinishingItem[];
}

export interface CalculatePriceResponse {
  status: string;
  timestamp?: string;
  estimate: PriceEstimate;
  breakdown: PriceBreakdown;
}

/**
 * 가격 계산
 * - GET ?action=calculate-price
 * - 카드 사이즈, 종이, 수량, 인쇄 면/색상, 후가공 옵션을 기준으로 견적을 계산
 */
export async function calculatePrice(
  params: CalculatePriceParams,
): Promise<CalculatePriceResponse> {
  const search = new URLSearchParams();

  search.set('action', 'calculate-price');
  search.set('cardSize', params.cardSize);
  search.set('paperType', params.paperType);
  search.set('quantity', String(params.quantity));
  search.set('printSide', params.printSide);
  search.set('printColor', params.printColor);

  if (params.finishing && params.finishing.length > 0) {
    search.set('finishing', JSON.stringify(params.finishing));
  }

  const res = await fetch(`${PRICE_API_BASE}?${search.toString()}`);

  if (!res.ok) {
    throw new Error(`calculate-price failed: HTTP ${res.status}`);
  }

  const data = (await res.json()) as CalculatePriceResponse;
  return data;
}



// -------------------- 주문 제출 API --------------------

// 주문 제출 시 프론트에서 넘겨줄 타입
export interface SubmitOrderParams {
    // 고객 정보
    name: string;
    phone: string;
    email: string;
    company?: string;
    desiredDate: string;
    address: string;
    addressDetail?: string;
  
    // 명함 옵션
    cardSize: string;        // "90x50" 또는 커스텀 텍스트
    paperType: string;       // 종이 타입 ID (예: "art")
    paperWeight?: string;    // 평량 (예: "250")
    quantity: number;
    printSide: PrintSide;    // "single" | "double"
    printColor: PrintColor;  // "color" | "bw"
    finishing?: FinishingSelectionParam[]; // 가격 계산과 동일한 포맷
    otherRequests?: string;  // 추가 요청 사항
  
    // 결제 / 동의
    totalAmount: number;     // 최종 견적 금액 (serverEstimate.total)
    depositorName: string;   // 입금자명
    privacyConsent: boolean; // 개인정보 동의 체크 여부
  
    // 디자인 파일 (선택)
    designFile?: File;
  }
  
  // 서버 응답 타입
  export interface SubmitOrderResponse {
    status: string;
    orderId?: string;
    message?: string;
    fileUrl?: string;
  }
  
  // 파일을 Base64 문자열로 변환 (Swagger 예시 그대로)
  async function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(',')[1]; // "data:...;base64,xxxx" → "xxxx"
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  }
  
  /**
   * 주문 제출
   * - POST ORDER_API_BASE
   * - FormData 로 필드 + (선택) 디자인 파일 전송
   */
  export async function submitOrder(
    params: SubmitOrderParams,
    signal?: AbortSignal,
  ): Promise<SubmitOrderResponse> {
    const formData = new FormData();
  
    formData.append('action', 'submit-order');
  
    // 고객 정보
    formData.append('name', params.name);
    formData.append('phone', params.phone);
    formData.append('email', params.email);
    if (params.company) formData.append('company', params.company);
    formData.append('desiredDate', params.desiredDate);
    formData.append('address', params.address);
    if (params.addressDetail) formData.append('addressDetail', params.addressDetail);
  
    // 명함 옵션
    formData.append('cardSize', params.cardSize);
    formData.append('paperType', params.paperType);
    if (params.paperWeight) formData.append('paperWeight', params.paperWeight);
    formData.append('quantity', String(params.quantity));
    formData.append('printSide', params.printSide);
    formData.append('printColor', params.printColor);
  
    if (params.finishing && params.finishing.length > 0) {
      formData.append('finishing', JSON.stringify(params.finishing));
    }
    if (params.otherRequests) {
      formData.append('otherRequests', params.otherRequests);
    }
  
    // 금액 / 결제
    formData.append('totalAmount', String(params.totalAmount));
    formData.append('depositorName', params.depositorName);
    formData.append('privacyConsent', params.privacyConsent ? 'true' : 'false');
  
    // 디자인 파일 (선택)
    if (params.designFile) {
      const base64 = await fileToBase64(params.designFile);
      formData.append('designFileBase64', base64);
      formData.append('designFileName', params.designFile.name);
      formData.append('designFileType', params.designFile.type || 'application/octet-stream');
    }
  
    const res = await fetch(ORDER_API_BASE, {
      method: 'POST',
      body: formData,
      signal,
    });
  
    if (!res.ok) {
      throw new Error(`submit-order failed: HTTP ${res.status}`);
    }
  
    const data = (await res.json()) as SubmitOrderResponse;
    return data;
  }