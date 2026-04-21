import { Link } from "react-router";
import { ProductCard } from "../components/product-card";
import { Button } from "../components/ui/button";
import { mockProducts, categories } from "../data/mockData";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";

export function HomePage() {
  const featuredProducts = mockProducts.slice(0, 4);
  const recentProducts = mockProducts.slice(4, 8);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl mb-6">
              Sàn Giao Dịch Linh Kiện PC Cũ
            </h1>
            <p className="text-lg md:text-xl mb-8 text-blue-100">
              Mua bán linh kiện máy tính cũ uy tín, chất lượng. Kết nối người mua và người bán trực tiếp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button size="lg" variant="secondary" className="gap-2">
                  Xem sản phẩm
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/post">
                <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                  Đăng tin ngay
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl mb-8 text-center">
            Danh Mục Sản Phẩm
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
            {categories.map((category) => {
              const Icon = (LucideIcons as any)[category.icon] || LucideIcons.Box;
              return (
                <Link
                  key={category.name}
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-sm text-center">{category.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl">
              Sản Phẩm Nổi Bật
            </h2>
            <Link to="/products">
              <Button variant="ghost" className="gap-2">
                Xem tất cả
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Products */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl">
              Sản Phẩm Mới Đăng
            </h2>
            <Link to="/products">
              <Button variant="ghost" className="gap-2">
                Xem tất cả
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl mb-12 text-center">
            Tại Sao Chọn Chúng Tôi?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LucideIcons.ShieldCheck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl mb-2">An Toàn & Uy Tín</h3>
              <p className="text-gray-600">
                Hệ thống đánh giá người bán minh bạch, giao dịch an toàn
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LucideIcons.Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2">Nhanh Chóng</h3>
              <p className="text-gray-600">
                Đăng tin dễ dàng, tìm kiếm nhanh chóng, kết nối trực tiếp
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LucideIcons.DollarSign className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl mb-2">Giá Tốt</h3>
              <p className="text-gray-600">
                Giao dịch trực tiếp C2C, không qua trung gian, giá cả hợp lý
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
