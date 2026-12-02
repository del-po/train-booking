// API-ს მთლიანი პასუხი (გამოიყენება ყველა, ძიების და ფილტრის ენდფოინთებისთვის)
export interface TrainListResponse {
  data: TrainList;
}

// data-ს შიგთავსი: მატარებლების სია და გვერდების ინფორმაცია
export interface TrainList {
  items: Train[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  hasMore: boolean;
}

// ერთი მატარებელი (ერთი ბარათი)
export interface Train {
  id: number;
  number: number;
  name: string;
  thumbnail: string;
  coachesCount: number;
  totalSeats: number;
}
