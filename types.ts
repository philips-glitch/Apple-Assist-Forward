
export type Language = 'JP' | 'EN';

export enum VehicleStatus {
  DRAFT = '一時保存中',
  PUBLISHED = '掲載中',
  NEGOTIATION = '商談中',
  SOLD = '成約',
  CANCELLED = '掲載終了'
}

export const STATUS_LABELS: Record<Language, Record<VehicleStatus, string>> = {
  JP: {
    [VehicleStatus.DRAFT]: '一時保存中',
    [VehicleStatus.PUBLISHED]: '掲載中',
    [VehicleStatus.NEGOTIATION]: '商談中',
    [VehicleStatus.SOLD]: '成約',
    [VehicleStatus.CANCELLED]: '掲載終了',
  },
  EN: {
    [VehicleStatus.DRAFT]: 'Draft',
    [VehicleStatus.PUBLISHED]: 'Published',
    [VehicleStatus.NEGOTIATION]: 'Negotiating',
    [VehicleStatus.SOLD]: 'Sold',
    [VehicleStatus.CANCELLED]: 'Cancelled',
  }
};

export type ListingType = 'AUCTION' | 'CONSIGNMENT' | 'BOTH';

export interface Vehicle {
  id: string;
  name: string;
  maker: string;
  model: string;
  year: string;
  firstRegistration?: string; // 初度登録年月
  mileage: string;
  price: number; 
  buyNowPrice?: number;
  consignmentPrice?: number;
  marketPrice?: number;
  listingType?: ListingType;
  status: VehicleStatus;
  location: string;
  inspectionExpiry: string;
  repairHistory: 'Yes' | 'No';
  imageUrl: string;
  additionalImages?: string[]; // 複数画像用
  customerName: string; 
  storeName: string; // 出品店舗名 (管理者画面用)
  customerEmail?: string; 
  customerPhone?: string; 
  ownerName?: string; 
  endTime: string;
  bids: number;
  description?: string; // 旧来の簡易説明
  freeMemo?: string; // 車両登録時のフリー入力欄
  aiGrade?: string;
  createdAt?: string; // 掲載開始日
  modelCode?: string;
  color?: string; // カラー
  grade?: string; // グレード
  lastStep?: number; // ウィザードの最終保存ステップ
  
  // 評価情報 (Step 4)
  overallGrade?: string; // 総合評価点
  interiorGrade?: string; // 内装評価
  exteriorGrade?: string; // 外装評価
  smellPresence?: 'Y' | 'N'; // 臭いありなし
  smellDetails?: string; // 臭い詳細
  inspectionChart?: string; // 車両展開図 (PDF等)

  // ステップ2の追加項目
  hasManual?: boolean; // 取り扱い説明書
  hasWarranty?: boolean; // 保証書・整備手帳
  hasSpareKey?: boolean; // スペアキー

  // 主要装備項目
  hasSunroof?: boolean; // サンルーフ
  hasLeatherSeat?: boolean; // 革シート
  hasNavi?: boolean; // カーナビ
  hasRearMonitor?: boolean; // 後席モニター
  hasSafetySystem?: boolean; // 衝突安全装置
  hasAero?: boolean; // エアロ
  
  // 車検証項目
  chassisNumber?: string; // 車台番号
  registrationNumber?: string; // 自動車登録番号/車両番号
  issueDate?: string; // 登録年月日/交付年月日
  vehicleType?: string; // 自動車の種別
  purpose?: string; // 用途
  usageType?: string; // 自家用・事業用の別
  bodyShape?: string; // 車体の形状
  fuelType?: string; // 燃料の種類
  engineModel?: string; // 原動機の型式
  displacement?: string; // 総排気量又は定格出力
  modelDesignationNo?: string; // 型式指定番号
  classificationNo?: string; // 類別区分番号
  frontFrontAxleWeight?: string; // 前前軸重
  frontRearAxleWeight?: string; // 前後軸重
  rearFrontAxleWeight?: string; // 後前軸重
  rearRearAxleWeight?: string; // 後後軸重
  capacity?: string; // 乗車定員
  maxPayload?: string; // 最大積載量
  weight?: string; // 車両重量
  grossWeight?: string; // 車両総重量
  length?: string; // 長さ
  width?: string; // 幅
  height?: string; // 高さ
  userName?: string; // 使用者の氏名又は名称
  remarks?: string; // 備考
}

export interface Message {
  id: string;
  vehicleId: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isRead: boolean;
  buyerId: string; // Thread grouping ID
}

export interface Bid {
  id: string;
  vehicleId: string;
  bidderName: string;
  bidderId?: string;
  amount: number;
  timestamp: string;
  status: 'Active' | 'Rejected' | 'Accepted' | 'Pending';
  type: 'BID' | 'OFFER';
  message?: string;
}

export type UserRole = 'ADMIN' | 'SELLER' | 'BUYER';

export type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'OPERATION_ADMIN';

export interface User {
  id: string;
  username: string; // ログイン用ID（英数字）
  name: string;     // 表示名（日本語可）
  role: UserRole;
  adminRole?: AdminRole;
  storeName?: string;
  storeId?: string;
  avatar: string;
  email?: string;
  password?: string;
  status?: 'Active' | 'Inactive' | 'Invited' | 'Pending Activation';
  lastLogin?: string;
}

export interface Store {
  id: string;
  type: 'DIRECT' | 'FRANCHISE' | 'OTHER'; // 直営店/加盟店/その他
  companyName: string;
  name: string;
  prefecture: string; // 都道府県
  phone: string;
  email: string; // 代表メールアドレス
  lineId: string; // 代表LINE
  status: 'Active' | 'Inactive';
  joinedDate: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  lineId: string; // LINE ID
  prefecture?: string;
  address?: string;
  source: 'NEW' | 'coco' | 'ADB';
  store: string;
  lastSync: string;
}

export type ViewState = 
  | 'DASHBOARD' 
  | 'SEARCH_VEHICLES' 
  | 'MY_INVENTORY'    
  | 'NEGOTIATION_DETAIL' 
  | 'NEGOTIATION_HISTORY'
  | 'MY_BIDS'
  | 'WATCHLIST'
  | 'ADMIN_BID_MGMT'
  | 'ADMIN_STORE_MASTER'
  | 'ADMIN_CUSTOMER_MASTER'
  | 'ADMIN_STORE_USERS'
  | 'ADMIN_ADMIN_USERS'
  | 'ADMIN_DOCS';
