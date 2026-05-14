export function PricingCTA(){
  return `
  
  <section id="pricing" class="py-24 bg-gray-50">
  
  <div class="max-w-7xl mx-auto px-6">
  
  <!-- TITLE -->
  <div class="text-center mb-12">
  
  <h2 class="text-4xl font-bold text-gray-900">
  Our Plans
  </h2>
  
  <p class="text-gray-600 mt-3">
  Choose a pricing plan that fits your needs.
  </p>
  
  <!-- TOGGLE -->
  <div class="flex items-center justify-center gap-4 mt-8">
  
  <span class="text-gray-500">Monthly</span>
  
  <label class="relative inline-flex items-center cursor-pointer">
  
  <input type="checkbox" id="billingToggle" class="sr-only peer">
  
  <div class="w-14 h-7 bg-gray-300 rounded-full peer peer-checked:bg-green-600"></div>
  
  <div class="absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition peer-checked:translate-x-7"></div>
  
  </label>
  
  <span class="text-gray-500">Annually</span>
  
  </div>
  
  </div>
  
  <!-- RESIDENT PLANS -->
  <h3 class="text-2xl font-semibold mb-8 text-center">
  Residents
  </h3>
  
  <div class="grid md:grid-cols-3 gap-8 mb-20">
  
  <!-- BASIC -->
  <div class="bg-white p-10 rounded-xl shadow-md flex flex-col">
  
  <h4 class="text-xl font-semibold mb-4">Basic</h4>
  
  <div id="basicPrice" class="text-4xl font-bold text-green-600 mb-4">
  $5 <span class="text-sm">/month</span>
  </div>
  
  <p class="text-gray-500 mb-6">
  Ideal for small households with regular waste pickups.
  </p>
  
  <ul class="space-y-2 text-gray-600 mb-8 flex-1">
  <li>✔ Weekly pickup</li>
  <li>✔ Pickup reminders</li>
  <li>✔ Recycling tracking</li>
  <li>✔ Mobile notifications</li>
  </ul>
  
  <button class="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
  Get Started
  </button>
  
  </div>
  
  
  <!-- STANDARD -->
  <div class="bg-white p-10 rounded-xl shadow-lg border-2 border-green-600 flex flex-col relative">
  
  <span class="absolute top-4 right-4 bg-yellow-400 text-xs px-3 py-1 rounded-full">
  POPULAR
  </span>
  
  <h4 class="text-xl font-semibold mb-4">Standard</h4>
  
  <div id="standardPrice" class="text-4xl font-bold text-green-600 mb-4">
  $8 <span class="text-sm">/month</span>
  </div>
  
  <p class="text-gray-500 mb-6">
  Perfect for families with higher waste disposal needs.
  </p>
  
  <ul class="space-y-2 text-gray-600 mb-8 flex-1">
  <li>✔ Twice weekly pickup</li>
  <li>✔ Recycling tracking</li>
  <li>✔ Priority support</li>
  <li>✔ Pickup scheduling</li>
  </ul>
  
  <button class="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
  Get Started
  </button>
  
  </div>
  
  
  <!-- PREMIUM -->
  <div class="bg-white p-10 rounded-xl shadow-md flex flex-col">
  
  <h4 class="text-xl font-semibold mb-4">Premium</h4>
  
  <div id="premiumPrice" class="text-4xl font-bold text-green-600 mb-4">
  $12 <span class="text-sm">/month</span>
  </div>
  
  <p class="text-gray-500 mb-6">
  Best for households wanting maximum flexibility.
  </p>
  
  <ul class="space-y-2 text-gray-600 mb-8 flex-1">
  <li>✔ Unlimited pickups</li>
  <li>✔ Recycling analytics</li>
  <li>✔ Same-day pickup request</li>
  <li>✔ Priority service</li>
  </ul>
  
  <button class="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
  Get Started
  </button>
  
  </div>
  
  </div>
  
  
  <!-- COMMERCIAL -->
  <h3 class="text-2xl font-semibold mb-8 text-center">
  Commercial
  </h3>
  
  <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
  
  <div class="bg-white p-10 rounded-xl shadow-md flex flex-col">
  
  <h4 class="text-xl font-semibold mb-4">
  Small Business
  </h4>
  
  <div id="smallBusinessPrice" class="text-4xl font-bold text-green-600 mb-4">
  $40 <span class="text-sm">/month</span>
  </div>
  
  <ul class="space-y-2 text-gray-600 mb-8 flex-1">
  <li>✔ Scheduled waste pickup</li>
  <li>✔ Recycling reports</li>
  <li>✔ Business dashboard</li>
  <li>✔ Email support</li>
  </ul>
  
  <button class="bg-green-600 text-white py-3 rounded-lg">
  Contact Sales
  </button>
  
  </div>
  
  
  <div class="bg-green-600 text-white p-10 rounded-xl shadow-md flex flex-col">
  
  <h4 class="text-xl font-semibold mb-4">
  Enterprise
  </h4>
  
  <div id="enterprisePrice" class="text-4xl font-bold mb-4">
  $120 <span class="text-sm text-green-200">/month</span>
  </div>
  
  <ul class="space-y-2 text-green-100 mb-8 flex-1">
  <li>✔ Custom pickup schedule</li>
  <li>✔ Waste analytics dashboard</li>
  <li>✔ Dedicated support</li>
  <li>✔ Multi-location management</li>
  </ul>
  
  <button class="bg-white text-green-600 py-3 rounded-lg">
  Contact Sales
  </button>
  
  </div>
  
  </div>
  
  </div>
  </section>
  
  `
  }