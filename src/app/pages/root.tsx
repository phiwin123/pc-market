import { Outlet } from "react-router";
import { Header } from "../components/header";
import { Toaster } from "../components/ui/sonner";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Outlet />
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">PC Linh Kiện Cũ</h3>
              <p className="text-gray-400 text-sm">
                Sàn giao dịch linh kiện máy tính cũ uy tín, an toàn, nhanh chóng
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Về chúng tôi</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Giới thiệu</li>
                <li>Điều khoản sử dụng</li>
                <li>Chính sách bảo mật</li>
                <li>Liên hệ</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Hỗ trợ</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Hướng dẫn mua bán</li>
                <li>Quy định đăng tin</li>
                <li>An toàn giao dịch</li>
                <li>Câu hỏi thường gặp</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Liên hệ</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: support@pclinhkiencu.vn</li>
                <li>Hotline: 1900 xxxx</li>
                <li>Giờ làm việc: 8:00 - 22:00</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2026 PC Linh Kiện Cũ. All rights reserved.
          </div>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
