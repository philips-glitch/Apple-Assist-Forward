
import { Vehicle, VehicleStatus, User, Store, Bid, Message, Customer } from './types';

export const MOCK_STORES: Store[] = [
  { 
    id: 'S-001', 
    type: 'DIRECT', 
    companyName: 'アップルインターナショナル株式会社', 
    name: 'アップル本部', 
    prefecture: '東京都', 
    phone: '03-1234-5678', 
    email: 'hq-contact@apple-auto.jp',
    lineId: '@apple_hq',
    status: 'Active', 
    joinedDate: '2010/01/01' 
  },
  { 
    id: 'S-002', 
    type: 'FRANCHISE',
    companyName: '三重オートセールス', 
    name: 'アップル四日市店', 
    prefecture: '三重県', 
    phone: '059-123-4567', 
    email: 'yokkaichi@example.jp',
    lineId: '@apple_yokkaichi',
    status: 'Active', 
    joinedDate: '2015/04/01' 
  },
  { 
    id: 'S-003', 
    type: 'FRANCHISE',
    companyName: '福岡カーライフ', 
    name: 'アップル福岡店', 
    prefecture: '福岡県', 
    phone: '092-987-6543', 
    email: 'fukuoka@apple-f.jp',
    lineId: '@apple_fukuoka',
    status: 'Active', 
    joinedDate: '2018/09/01' 
  },
];

export const MOCK_USERS: User[] = [
  { id: 'U-ADMIN-SUPER', username: 'admin01', name: '山田 太郎', role: 'ADMIN', adminRole: 'SUPER_ADMIN', storeName: 'アップル本部', storeId: 'S-001', avatar: 'https://picsum.photos/100/100?random=99', email: 'yamada@apple-international.com', status: 'Active', lastLogin: '2023/10/27 09:15' },
  { id: 'U-SELLER', username: 'tanaka01', name: '田中 花子', role: 'SELLER', storeName: 'アップル四日市店', storeId: 'S-002', avatar: 'https://picsum.photos/100/100?random=98', email: 'tanaka@apple-yokkaichi.com', status: 'Active', lastLogin: '2023/10/26 18:20' },
  { id: 'U-BUYER', username: 'suzuki01', name: '鈴木 次郎', role: 'BUYER', storeName: 'アップル福岡店', storeId: 'S-003', avatar: 'https://picsum.photos/100/100?random=97', email: 'suzuki@apple-fukuoka.com', status: 'Active', lastLogin: '2023/10/25 11:05' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'C-001', name: '佐藤 健一', phone: '090-1111-2222', email: 'sato@example.com', lineId: '@sato_ken', source: 'NEW', store: 'アップル四日市店', lastSync: '2023/10/20' },
  { id: 'C-002', name: '高橋 怜奈', phone: '080-3333-4444', email: 'takahashi@coco.jp', lineId: '@reina_t', source: 'coco', store: 'アップル福岡店', lastSync: '2023/10/25' },
  { id: 'C-003', name: '伊藤 博', phone: '070-5555-6666', email: 'ito@adb.com', lineId: '@ito_hiro', source: 'ADB', store: 'アップル本部', lastSync: '2023/10/26' },
  { id: 'C-004', name: '渡辺 真一', phone: '090-7777-8888', email: 'watanabe@example.jp', lineId: '@watanabe_s', source: 'NEW', store: 'アップル四日市店', lastSync: '2023/10/15' },
];

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'V-001',
    name: '日産 ノート',
    maker: '日産',
    model: 'ノート',
    year: '2015',
    firstRegistration: '2015/06',
    mileage: '51,000',
    price: 1000000,
    listingType: 'AUCTION',
    status: VehicleStatus.PUBLISHED,
    location: '福岡県',
    inspectionExpiry: '2026/07',
    repairHistory: 'No',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    additionalImages: [
        'https://picsum.photos/800/600?random=11',
        'https://picsum.photos/800/600?random=12',
        'https://picsum.photos/800/600?random=13',
    ],
    customerName: '佐藤 健一', // Consigned via Yokkaichi Store
    storeName: 'アップル四日市店',
    endTime: '2025/11/15 18:00',
    createdAt: '2023/10/20 09:00',
    bids: 3,
    modelCode: 'DBA-E12',
    color: 'シルバー',
    grade: 'X DIG-S',
    overallGrade: '4.0',
    interiorGrade: 'B',
    exteriorGrade: '3.5',
    smellPresence: 'N',
    freeMemo: '日常の足として利用していました。機関良好です。',
    hasNavi: true,
    hasSafetySystem: true
  },
  {
    id: 'V-002',
    name: 'トヨタ アルファード 2.5 S',
    maker: 'トヨタ',
    model: 'アルファード',
    year: '2020',
    firstRegistration: '2020/03',
    mileage: '24,000',
    price: 3500000,
    buyNowPrice: 4200000,
    listingType: 'BOTH',
    status: VehicleStatus.NEGOTIATION,
    location: '東京都',
    inspectionExpiry: '2025/03',
    repairHistory: 'No',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    additionalImages: [
        'https://picsum.photos/800/600?random=21',
        'https://picsum.photos/800/600?random=22',
        'https://picsum.photos/800/600?random=23',
    ],
    customerName: '伊藤 博', // Consigned via HQ
    storeName: 'アップル本部',
    endTime: '2025/10/12 20:00',
    createdAt: '2023/10/21 11:30',
    bids: 5,
    modelCode: '3BA-AGH30W',
    color: 'パールホワイト',
    grade: '2.5 S Cパッケージ',
    overallGrade: '4.5',
    interiorGrade: 'A',
    exteriorGrade: '4.5',
    smellPresence: 'Y',
    smellDetails: '禁煙車ですが、ペット（小型犬）を乗せていたことがあります。清掃済み。',
    freeMemo: 'ワンオーナー車。室内保管で非常に綺麗です。サンルーフ付き。',
    inspectionChart: 'https://example.com/mock-inspection-chart.pdf',
    hasSunroof: true,
    hasLeatherSeat: true,
    hasNavi: true,
    hasRearMonitor: true,
    hasSafetySystem: true,
    hasAero: true
  },
  {
    id: 'V-003',
    name: 'マツダ CX-5 2.2 XD L',
    maker: 'マツダ',
    model: 'CX-5',
    year: '2018',
    firstRegistration: '2018/11',
    mileage: '42,000',
    price: 2100000,
    listingType: 'CONSIGNMENT',
    status: VehicleStatus.PUBLISHED,
    location: '三重県',
    inspectionExpiry: '2024/11',
    repairHistory: 'No',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    customerName: '渡辺 真一',
    storeName: 'アップル四日市店',
    endTime: '2025/05/20 12:00',
    createdAt: '2023/10/22 15:45',
    bids: 1,
    modelCode: '3DA-KF2P',
    color: 'ソウルレッドクリスタルメタリック',
    grade: 'XD Lパッケージ 4WD',
    overallGrade: '4.0',
    interiorGrade: 'B',
    exteriorGrade: '4.0',
    smellPresence: 'N',
    freeMemo: 'ディーゼルモデル、マツダコネクト最新アップデート済み。',
    hasLeatherSeat: true,
    hasNavi: true,
    hasSafetySystem: true
  },
];

export const MOCK_MESSAGES: Message[] = [
  // Thread 1: Alphard (V-002) - U-BUYER (Fukuoka) vs SELLER (HQ/Admin as seller of V-002)
  { id: 'M-001', vehicleId: 'V-002', buyerId: 'U-BUYER', senderId: 'U-BUYER', senderName: 'アップル福岡店 鈴木', text: 'この車両の在庫状況を確認させてください。', timestamp: '2023/10/26 10:00', isRead: true },
  { id: 'M-002', vehicleId: 'V-002', buyerId: 'U-BUYER', senderId: 'U-ADMIN-SUPER', senderName: 'アップル本部 山田', text: 'お問い合わせありがとうございます。在庫ございます。内装も非常に状態が良いですよ。', timestamp: '2023/10/26 11:00', isRead: true },
  { id: 'M-004', vehicleId: 'V-002', buyerId: 'U-BUYER', senderId: 'U-BUYER', senderName: 'アップル福岡店 鈴木', text: 'ありがとうございます。スペアキーはございますか？', timestamp: '2023/10/26 11:30', isRead: false }, // Unread for seller (HQ)

  // Thread 2: Note (V-001) - U-BUYER (Fukuoka) vs U-SELLER (Yokkaichi)
  { id: 'M-005', vehicleId: 'V-001', buyerId: 'U-BUYER', senderId: 'U-BUYER', senderName: 'アップル福岡店 鈴木', text: '陸送費を含めた見積もりをお願いします。配送先は福岡市博多区です。', timestamp: '2023/10/27 09:15', isRead: true },
  { id: 'M-006', vehicleId: 'V-001', buyerId: 'U-BUYER', senderId: 'U-SELLER', senderName: 'アップル四日市店 田中', text: 'お問い合わせありがとうございます。陸送費は約4.5万円となります。', timestamp: '2023/10/27 10:45', isRead: false }, // Unread for buyer (Fukuoka)

  // Thread 3: CX-5 (V-003) - Some Other Buyer vs U-SELLER (Yokkaichi)
  { id: 'M-007', vehicleId: 'V-003', buyerId: 'U-OTHER-01', senderId: 'U-OTHER-01', senderName: 'アップル横浜店 佐藤', text: 'タイヤの溝は何ミリ程度残っていますか？', timestamp: '2023/10/27 14:00', isRead: true },
  { id: 'M-008', vehicleId: 'V-003', buyerId: 'U-OTHER-01', senderId: 'U-SELLER', senderName: 'アップル四日市店 田中', text: '前後とも約6mm残っております。', timestamp: '2023/10/27 15:30', isRead: true },

  // Admin monitor testing: Another buyer for Alphard
  { id: 'M-003', vehicleId: 'V-002', buyerId: 'U-OTHER-02', senderId: 'U-OTHER-02', senderName: 'アップ仙台店 高橋', text: '外装の傷について詳しく教えてください。左リアフェンダーに加筆があるように見えます。', timestamp: '2023/10/27 09:00', isRead: true },
];

export const MOCK_BIDS: Bid[] = [
  { id: 'B-001', vehicleId: 'V-001', bidderName: '鈴木 次郎', bidderId: 'U-BUYER', amount: 950000, timestamp: '2023/10/26 10:00', status: 'Active', type: 'BID' },
];

export const SALES_DATA = [
  { name: '1月', sales: 4000 },
  { name: '2月', sales: 3000 },
  { name: '3月', sales: 2000 },
  { name: '4月', sales: 2780 },
];

export const VEHICLE_MASTERS = {
  MAKERS: [
    'トヨタ', 'レクサス', '日産', 'ホンダ', 'マツダ', 'スバル', '三菱', 'スズキ', 'ダイハツ', '光岡自動車',
    'いすゞ', '日野', '三菱ふそう', 'UDトラックス',
    'メルセデス・ベンツ', 'ＢＭＷ', 'アウディ', 'フォルクスワーゲン', 'ポルシェ', 'ミニ', 'ボルボ', 'シボレー',
    'キャデラック', 'テスラ', 'フィアット', 'アルファ　ロメオ', 'フェラーリ', 'ランボルギーニ', 'マセラティ',
    'アバルト', 'ジャガー', 'ランドローバー', 'ベントレー', 'ロールスロイス', 'アストンマーティン', 'ロータス',
    'マクラーレン', 'クライスラー', 'ジープ', 'ダッジ', 'ルノー', 'プジョー', 'シトロエン', 'ヒョンデ', 'ＢＹＤ'
  ],
  COLORS: ['ホワイト', 'パール', 'ブラック', 'シルバー', 'グレー', 'レッド', 'ブルー', 'ベージュ', 'ブラウン', 'ゴールド', 'その他'],
  EQUIPMENT_OPTIONS: [
    { id: 'sunroof', label: 'サンルーフ' },
    { id: 'navi', label: 'ナビ' },
    { id: 'seat_heater', label: 'シートヒーター' }
  ],
  YEARS: Array.from({length: 40}, (_, i) => (new Date().getFullYear() - i).toString()),
  PREFECTURES: [
    '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
    '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
    '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県',
    '岐阜県', '静岡県', '愛知県', '三重県',
    '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県',
    '鳥取県', '島根県', '岡山県', '広島県', '山口県',
    '徳島県', '香川県', '愛媛県', '高知県',
    '福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県'
  ],
  MODELS_BY_MAKER: {
    'トヨタ': ['プリウス', 'アルファード'],
    '日産': ['ノート', 'セレナ'],
  } as Record<string, string[]>,
};
