import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-yellow-50 font-sans text-gray-900">
      <header className="bg-yellow-500 text-white p-6 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-800">든든 김밥</h1>
          <nav className="space-x-6 hidden md:flex text-gray-800 font-medium">
            <a href="#" className="hover:text-yellow-900 transition">메뉴</a>
            <a href="#" className="hover:text-yellow-900 transition">단체주문</a>
            <a href="#" className="hover:text-yellow-900 transition">리뷰</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <section className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-yellow-900">하루를 채우는 건강한 한 끼</h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">엄선된 좋은 재료로 정성껏 말아낸 든든한 김밥을 만나보세요.</p>
          <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-10 rounded-full text-lg shadow-lg transition duration-300">
              배달 주문
            </button>
            <button className="bg-white hover:bg-gray-100 text-yellow-600 border-2 border-yellow-500 font-bold py-3 px-10 rounded-full text-lg shadow-md transition duration-300">
              포장 주문
            </button>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🍚</div>
            <h3 className="text-2xl font-bold mb-3 text-yellow-800">참치마요 김밥</h3>
            <p className="text-gray-600">고소한 참치와 부드러운 마요네즈의 환상 궁합.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:scale-105 transition duration-300 border-2 border-yellow-300">
            <div className="text-5xl mb-4">🥩</div>
            <h3 className="text-2xl font-bold mb-3 text-yellow-800">불고기 김밥</h3>
            <p className="text-gray-600">특제 소스로 맛을 낸 불고기가 가득 들어간 든든함.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">🥬</div>
            <h3 className="text-2xl font-bold mb-3 text-yellow-800">샐러드 김밥</h3>
            <p className="text-gray-600">아삭한 야채와 신선한 소스로 가벼운 한 끼.</p>
          </div>
        </section>

        <section className="bg-white border-4 border-yellow-200 rounded-3xl p-10 shadow-xl overflow-hidden relative">
          <div className="md:flex items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-4xl font-bold mb-6 text-yellow-900">우리의 고집</h2>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-yellow-800 mb-2">좋은 쌀</h4>
                  <p className="text-gray-700">도정 후 7일 이내의 최고급 경기미만을 사용합니다.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-yellow-800 mb-2">무항생제 계란</h4>
                  <p className="text-gray-700">신선하고 깨끗한 무항생제 계란만을 고집합니다.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-yellow-800 mb-2">전통 참기름</h4>
                  <p className="text-gray-700">방앗간에서 직접 짠 100% 순수 참기름을 사용합니다.</p>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
               <div className="w-64 h-64 bg-yellow-100 rounded-2xl rotate-12 flex items-center justify-center text-8xl shadow-lg border-b-8 border-yellow-300">🍱</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-12 px-6 mt-16 text-center">
        <p className="mb-4 text-xl font-bold text-yellow-500">든든 김밥</p>
        <p className="text-gray-400 mb-6">인천광역시 남동구 바른대로 789</p>
        <div className="flex justify-center space-x-4 mb-6 text-sm">
          <span>인스타그램</span>
          <span>페이스북</span>
          <span>블로그</span>
        </div>
        <p className="text-gray-500 text-xs">© 2026 Deundeun Gimbap. All rights reserved.</p>
      </footer>
    </div>
  );
}
