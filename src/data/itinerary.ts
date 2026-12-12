export interface MapPlace {
  japaneseName: string;
  displayLabel?: string;
}

export type TimelineCategory = 'flight' | 'car' | 'spot' | 'hotel' | 'dining';

export interface TimelineItem {
  id: string;
  timeLabel?: string;
  text: string;
  category: TimelineCategory;
  bookingCode?: string;
  isImportant?: boolean;
  places: MapPlace[];
}

export interface DaySchedule {
  id: string;
  dateLabel: string;
  weekday: string;
  fullTitle: string;
  items: TimelineItem[];
}

export interface FlightRecord {
  id: string;
  direction: string;
  text: string;
  bookingCode?: string;
  places: MapPlace[];
}

export interface RentalRecord {
  id: string;
  type: string;
  text: string;
  places: MapPlace[];
}

export interface HotelRecord {
  id: string;
  nightLabel: string;
  name: string;
  note?: string;
  places: MapPlace[];
}

export interface ReminderRecord {
  id: string;
  dateLabel: string;
  text: string;
  places?: MapPlace[];
}

export function buildGoogleMapsUrl(japaneseName: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(japaneseName)}`;
}

export const DAYS: DaySchedule[] = [
  {
    id: '12-31',
    dateLabel: '12/31',
    weekday: '（四）',
    fullTitle: '12/31（四）',
    items: [
      {
        id: 'd1-flight',
        timeLabel: '07:30',
        text: '07:30 星宇 JX846 台北→10:35 熊本（訂位代號 533E5E）',
        category: 'flight',
        bookingCode: '533E5E',
        places: [{ japaneseName: '阿蘇くまもと空港', displayLabel: '熊本機場 · 阿蘇くまもと空港' }],
      },
      {
        id: 'd1-car',
        timeLabel: '11:00',
        text: '11:00 Budget 熊本機場店取車',
        category: 'car',
        places: [{ japaneseName: 'バジェットレンタカー 熊本空港店' }],
      },
      {
        id: 'd1-castle',
        timeLabel: '下午',
        text: '下午熊本城',
        category: 'spot',
        places: [{ japaneseName: '熊本城' }],
      },
      {
        id: 'd1-hotel',
        text: '入住 REF Kumamoto／三井花園酒店熊本',
        category: 'hotel',
        places: [
          { japaneseName: 'レフ熊本 by ベッセルホテルズ' },
          { japaneseName: '三井ガーデンホテル熊本' },
        ],
      },
      {
        id: 'd1-dinner',
        text: '跨年夜晚餐提早吃',
        category: 'dining',
        isImportant: true,
        places: [],
      },
    ],
  },
  {
    id: '1-1',
    dateLabel: '1/1',
    weekday: '（五）',
    fullTitle: '1/1（五）',
    items: [
      {
        id: 'd2-shrine',
        text: '水前寺成趣園＋出水神社初詣',
        category: 'spot',
        places: [
          { japaneseName: '水前寺成趣園' },
          { japaneseName: '出水神社' },
        ],
      },
      {
        id: 'd2-lunch',
        text: '午餐サクラマチ',
        category: 'dining',
        places: [{ japaneseName: 'サクラマチ クマモト' }],
      },
      {
        id: 'd2-hotel',
        text: '開車往阿蘇，入住 Fairfield by Marriott 熊本阿蘇',
        category: 'hotel',
        places: [{ japaneseName: 'フェアフィールド･バイ･マリオット･熊本阿蘇' }],
      },
      {
        id: 'd2-dinner',
        text: '道の駅阿蘇買便當晚餐',
        category: 'dining',
        places: [{ japaneseName: '道の駅 阿蘇' }],
      },
    ],
  },
  {
    id: '1-2',
    dateLabel: '1/2',
    weekday: '（六）',
    fullTitle: '1/2（六）',
    items: [
      {
        id: 'd3-aso',
        text: '阿蘇神社初詣、大觀峰',
        category: 'spot',
        places: [
          { japaneseName: '阿蘇神社' },
          { japaneseName: '大観峰' },
        ],
      },
      {
        id: 'd3-hotel',
        timeLabel: '15:00–17:30',
        text: '15:00–17:30 入住黒川温泉 夢龍胆',
        category: 'hotel',
        isImportant: true,
        places: [{ japaneseName: '黒川温泉 夢龍胆' }],
      },
      {
        id: 'd3-dinner',
        timeLabel: '18:00',
        text: '18:00 會席晚餐',
        category: 'dining',
        isImportant: true,
        places: [{ japaneseName: '黒川温泉 夢龍胆' }],
      },
    ],
  },
  {
    id: '1-3',
    dateLabel: '1/3',
    weekday: '（日）',
    fullTitle: '1/3（日）',
    items: [
      {
        id: 'd4-morning',
        text: '夢龍胆早餐、泡湯',
        category: 'hotel',
        places: [{ japaneseName: '黒川温泉 夢龍胆' }],
      },
      {
        id: 'd4-checkout',
        timeLabel: '11:00',
        text: '11:00 退房回熊本市區',
        category: 'car',
        isImportant: true,
        places: [{ japaneseName: '黒川温泉 夢龍胆' }],
      },
      {
        id: 'd4-hotel',
        timeLabel: '15:00',
        text: '15:00 入住 ANA Crowne Plaza 熊本新天空',
        category: 'hotel',
        places: [{ japaneseName: 'ANAクラウンプラザホテル熊本ニュースカイ' }],
      },
      {
        id: 'd4-dinner',
        text: '下通逛街晚餐',
        category: 'dining',
        places: [{ japaneseName: '下通アーケード' }],
      },
    ],
  },
  {
    id: '1-4',
    dateLabel: '1/4',
    weekday: '（ㄧ）',
    fullTitle: '1/4（ㄧ）',
    items: [
      {
        id: 'd5-car',
        timeLabel: '09:30',
        text: '09:30 Budget 還車',
        category: 'car',
        isImportant: true,
        places: [{ japaneseName: 'バジェットレンタカー 熊本空港店' }],
      },
      {
        id: 'd5-flight',
        timeLabel: '11:45',
        text: '11:45 星宇 JX847 熊本→13:25 台北',
        category: 'flight',
        places: [{ japaneseName: '阿蘇くまもと空港', displayLabel: '熊本機場 · 阿蘇くまもと空港' }],
      },
    ],
  },
];

export const FLIGHTS: FlightRecord[] = [
  {
    id: 'flight-out',
    direction: '去程 · 12/31（四）',
    text: '07:30 星宇 JX846 台北→10:35 熊本（訂位代號 533E5E）',
    bookingCode: '533E5E',
    places: [{ japaneseName: '阿蘇くまもと空港' }],
  },
  {
    id: 'flight-in',
    direction: '回程 · 1/4（ㄧ）',
    text: '11:45 星宇 JX847 熊本→13:25 台北',
    places: [{ japaneseName: '阿蘇くまもと空港' }],
  },
];

export const CAR_RENTALS: RentalRecord[] = [
  {
    id: 'car-pickup',
    type: '取車 · 12/31（四）',
    text: '11:00 Budget 熊本機場店取車',
    places: [{ japaneseName: 'バジェットレンタカー 熊本空港店' }],
  },
  {
    id: 'car-return',
    type: '還車 · 1/4（ㄧ）',
    text: '09:30 Budget 還車',
    places: [{ japaneseName: 'バジェットレンタカー 熊本空港店' }],
  },
];

export const HOTELS: HotelRecord[] = [
  {
    id: 'hotel-1',
    nightLabel: '12/31（四）入住',
    name: 'REF Kumamoto／三井花園酒店熊本',
    places: [
      { japaneseName: 'レフ熊本 by ベッセルホテルズ' },
      { japaneseName: '三井ガーデンホテル熊本' },
    ],
  },
  {
    id: 'hotel-2',
    nightLabel: '1/1（五）入住',
    name: 'Fairfield by Marriott 熊本阿蘇',
    places: [{ japaneseName: 'フェアフィールド･バイ･マリオット･熊本阿蘇' }],
  },
  {
    id: 'hotel-3',
    nightLabel: '1/2（六）入住',
    name: '黒川温泉 夢龍胆',
    note: '15:00–17:30 入住 · 18:00 會席晚餐 · 1/3 11:00 退房',
    places: [{ japaneseName: '黒川温泉 夢龍胆' }],
  },
  {
    id: 'hotel-4',
    nightLabel: '1/3（日）入住',
    name: 'ANA Crowne Plaza 熊本新天空',
    note: '15:00 入住',
    places: [{ japaneseName: 'ANAクラウンプラザホテル熊本ニュースカイ' }],
  },
];

export const REMINDERS: ReminderRecord[] = [
  {
    id: 'rem-1',
    dateLabel: '12/31（四）',
    text: '跨年夜晚餐提早吃',
  },
  {
    id: 'rem-2',
    dateLabel: '1/2（六）',
    text: '1/2 15:00–17:30 入住夢龍胆且 18:00 會席晚餐',
    places: [{ japaneseName: '黒川温泉 夢龍胆' }],
  },
  {
    id: 'rem-3',
    dateLabel: '1/3（日）',
    text: '1/3 11:00 退房',
    places: [{ japaneseName: '黒川温泉 夢龍胆' }],
  },
  {
    id: 'rem-4',
    dateLabel: '1/4（ㄧ）',
    text: '1/4 09:30 Budget 還車',
    places: [{ japaneseName: 'バジェットレンタカー 熊本空港店' }],
  },
];
