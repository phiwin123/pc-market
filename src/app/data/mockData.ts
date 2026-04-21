export type ProductCondition = "Mới 100%" | "Như mới" | "Tốt" | "Khá" | "Trung bình";
export type ProductCategory = "CPU" | "GPU" | "RAM" | "Mainboard" | "Ổ cứng" | "PSU" | "Case" | "Tản nhiệt" | "Khác";

export interface Product {
  id: string;
  title: string;
  price: number;
  condition: ProductCondition;
  category: ProductCategory;
  description: string;
  images: string[];
  seller: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    totalSales: number;
  };
  location: string;
  createdAt: string;
  views: number;
  specifications?: Record<string, string>;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "NVIDIA RTX 3080 Ti 12GB - Zotac Gaming",
    price: 12500000,
    condition: "Tốt",
    category: "GPU",
    description: "Card đồ họa RTX 3080 Ti sử dụng 8 tháng, còn bảo hành 16 tháng. Không đào, không lỗi. Hiệu năng mạnh mẽ cho gaming và render. Kèm hộp full box.",
    images: ["https://images.unsplash.com/photo-1604361060556-5de6bf0b4163?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGdyYXBoaWNzJTIwY2FyZCUyMEdQVXxlbnwxfHx8fDE3NzYyMzgzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s1",
      name: "Nguyễn Văn A",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
      rating: 4.8,
      totalSales: 47
    },
    location: "Hà Nội",
    createdAt: "2026-04-10T08:00:00Z",
    views: 234,
    specifications: {
      "Hãng": "Zotac",
      "Dung lượng": "12GB GDDR6X",
      "Nguồn yêu cầu": "750W",
      "Bảo hành": "16 tháng"
    }
  },
  {
    id: "2",
    title: "Intel Core i7-12700K (12 nhân 20 luồng)",
    price: 6800000,
    condition: "Như mới",
    category: "CPU",
    description: "CPU Intel thế hệ 12, hiệu năng cao cho gaming và làm việc. Sử dụng 3 tháng, còn nguyên seal, full box. Không lỗi, chạy cực kỳ ổn định.",
    images: ["https://images.unsplash.com/photo-1588732283387-96e6650e7fae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHByb2Nlc3NvciUyMENQVXxlbnwxfHx8fDE3NzYyMzgzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s2",
      name: "Trần Thị B",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
      rating: 5.0,
      totalSales: 123
    },
    location: "TP Hồ Chí Minh",
    createdAt: "2026-04-12T10:30:00Z",
    views: 456,
    specifications: {
      "Socket": "LGA1700",
      "Số nhân": "12 nhân 20 luồng",
      "Xung nhịp": "3.6GHz - 5.0GHz",
      "TDP": "125W"
    }
  },
  {
    id: "3",
    title: "Corsair Vengeance RGB 32GB (2x16GB) DDR4 3200MHz",
    price: 2200000,
    condition: "Tốt",
    category: "RAM",
    description: "Ram DDR4 32GB tổng, 2 thanh 16GB. Led RGB đẹp, tản nhiệt tốt. Sử dụng 1 năm, không lỗi. Test kỹ trước khi giao.",
    images: ["https://images.unsplash.com/photo-1672165407836-4c376e7d72c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMFJBTSUyMG1lbW9yeXxlbnwxfHx8fDE3NzYyMjg0MTV8MA&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s3",
      name: "Lê Văn C",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
      rating: 4.5,
      totalSales: 28
    },
    location: "Đà Nẵng",
    createdAt: "2026-04-11T14:20:00Z",
    views: 189,
    specifications: {
      "Hãng": "Corsair",
      "Dung lượng": "32GB (2x16GB)",
      "Bus": "3200MHz",
      "CAS Latency": "CL16"
    }
  },
  {
    id: "4",
    title: "ASUS ROG Strix B550-F Gaming (AM4)",
    price: 3200000,
    condition: "Tốt",
    category: "Mainboard",
    description: "Mainboard ASUS ROG cao cấp, hỗ trợ CPU AMD Ryzen. Đầy đủ tính năng gaming, RGB Aura Sync. Sử dụng 10 tháng, còn bảo hành 26 tháng.",
    images: ["https://images.unsplash.com/photo-1562408590-e32931084e23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMG1vdGhlcmJvYXJkfGVufDF8fHx8MTc3NjE4NTgzM3ww&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s1",
      name: "Nguyễn Văn A",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
      rating: 4.8,
      totalSales: 47
    },
    location: "Hà Nội",
    createdAt: "2026-04-13T09:15:00Z",
    views: 312,
    specifications: {
      "Socket": "AM4",
      "Chipset": "B550",
      "RAM": "DDR4 lên đến 128GB",
      "Khe M.2": "2 khe"
    }
  },
  {
    id: "5",
    title: "Samsung 970 EVO Plus 1TB NVMe M.2",
    price: 1800000,
    condition: "Như mới",
    category: "Ổ cứng",
    description: "SSD NVMe Samsung 970 EVO Plus 1TB, tốc độ đọc/ghi cực nhanh. Sử dụng 4 tháng, health 100%. Kèm hộp và phụ kiện đầy đủ.",
    images: ["https://images.unsplash.com/photo-1756836857570-127b0408b676?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTU0QlMjBzdG9yYWdlJTIwZHJpdmV8ZW58MXx8fHwxNzc2MjM4MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s4",
      name: "Phạm Thị D",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=4",
      rating: 4.9,
      totalSales: 85
    },
    location: "Hải Phòng",
    createdAt: "2026-04-14T11:45:00Z",
    views: 278,
    specifications: {
      "Dung lượng": "1TB",
      "Giao tiếp": "NVMe M.2",
      "Tốc độ đọc": "3500 MB/s",
      "Tốc độ ghi": "3300 MB/s"
    }
  },
  {
    id: "6",
    title: "Cooler Master V750 Gold - 750W Full Modular",
    price: 1500000,
    condition: "Tốt",
    category: "PSU",
    description: "Nguồn Cooler Master 750W, 80 Plus Gold, full modular tiện lắp ráp. Dây nguồn đầy đủ, sử dụng 1 năm, không lỗi. Chạy êm, ổn định.",
    images: ["https://images.unsplash.com/photo-1754928864335-608149b7f6a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHBvd2VyJTIwc3VwcGx5fGVufDF8fHx8MTc3NjIyODQxNnww&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s2",
      name: "Trần Thị B",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
      rating: 5.0,
      totalSales: 123
    },
    location: "TP Hồ Chí Minh",
    createdAt: "2026-04-09T16:00:00Z",
    views: 167,
    specifications: {
      "Công suất": "750W",
      "Chứng nhận": "80 Plus Gold",
      "Modular": "Full Modular",
      "Bảo hành": "24 tháng"
    }
  },
  {
    id: "7",
    title: "AMD Ryzen 5 5600X (6 nhân 12 luồng)",
    price: 3200000,
    condition: "Tốt",
    category: "CPU",
    description: "CPU AMD Ryzen 5 5600X, hiệu năng tốt cho gaming. Sử dụng 18 tháng, chạy ổn định. Kèm tản nhiệt gốc chưa bóc.",
    images: ["https://images.unsplash.com/photo-1588732283387-96e6650e7fae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHByb2Nlc3NvciUyMENQVXxlbnwxfHx8fDE3NzYyMzgzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s5",
      name: "Hoàng Văn E",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=5",
      rating: 4.7,
      totalSales: 63
    },
    location: "Cần Thơ",
    createdAt: "2026-04-08T13:30:00Z",
    views: 421,
    specifications: {
      "Socket": "AM4",
      "Số nhân": "6 nhân 12 luồng",
      "Xung nhịp": "3.7GHz - 4.6GHz",
      "TDP": "65W"
    }
  },
  {
    id: "8",
    title: "G.SKILL Trident Z RGB 16GB (2x8GB) DDR4 3600MHz",
    price: 1400000,
    condition: "Như mới",
    category: "RAM",
    description: "Ram G.SKILL Trident Z RGB 16GB, bus 3600MHz cao. Led RGB đẹp mắt, tản nhiệt nhôm cao cấp. Sử dụng 5 tháng, test kỹ trước giao.",
    images: ["https://images.unsplash.com/photo-1672165407836-4c376e7d72c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMFJBTSUyMG1lbW9yeXxlbnwxfHx8fDE3NzYyMjg0MTV8MA&ixlib=rb-4.1.0&q=80&w=1080"],
    seller: {
      id: "s3",
      name: "Lê Văn C",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
      rating: 4.5,
      totalSales: 28
    },
    location: "Đà Nẵng",
    createdAt: "2026-04-15T07:20:00Z",
    views: 203,
    specifications: {
      "Hãng": "G.SKILL",
      "Dung lượng": "16GB (2x8GB)",
      "Bus": "3600MHz",
      "CAS Latency": "CL18"
    }
  }
];

export const categories: { name: ProductCategory; icon: string }[] = [
  { name: "CPU", icon: "Cpu" },
  { name: "GPU", icon: "Box" },
  { name: "RAM", icon: "MemoryStick" },
  { name: "Mainboard", icon: "CircuitBoard" },
  { name: "Ổ cứng", icon: "HardDrive" },
  { name: "PSU", icon: "Zap" },
  { name: "Case", icon: "Package" },
  { name: "Tản nhiệt", icon: "Fan" },
  { name: "Khác", icon: "MoreHorizontal" }
];
