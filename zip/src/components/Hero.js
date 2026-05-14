export function Hero(){
    return `
    <section class="w-full h-[calc(100vh-80px)] flex items-center">
  
      <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
  
        <!-- LEFT CONTENT -->
        <div>
          <h1 class="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Takaenda Waste
            Management System
          </h1>
  
          <p class="text-green-600 font-semibold mt-4 text-lg">
            Efficient Waste Collection for Cleaner Communities
          </p>
  
          <p class="text-gray-600 mt-4 max-w-lg">
            Schedule pickups, track collections in real time, and improve
            coordination between households, drivers, and administrators —
            all from one centralized platform.
          </p>
  
          <div class="flex gap-4 mt-8">
          <a href="#pricing">
            <button class="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition">
              Request Collection
            </button>
          </a>
            
          <a href="#howitworks">
            <button class="border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
              Learn More
            </button>
          </a>
          </div>
        </div>
  
        <!-- RIGHT IMAGE -->
        <div class="relative h-[420px] md:h-[520px] rounded-l-3xl overflow-hidden shadow-xl">
  
          <img 
            src="../public/heroImage1.png"
            alt="Garbage Truck"
            class="w-full h-full object-cover"
          />
  
        </div>
  
      </div>
  
    </section>
    `;
  }