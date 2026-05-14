export function SignupForm() {

    return `
    <section class="min-h-screen flex items-center justify-center bg-gray-100">
    
    <div class="bg-white p-10 rounded-xl shadow-lg w-full max-w-md">
    
    <h2 class="text-3xl font-bold text-center mb-6">
    Create Account
    </h2>
    
    <form id="signupForm" class="space-y-5">
    
    <!-- FULL NAME -->
    <div>
    <label class="block text-sm font-medium mb-1">
    Full Name
    </label>
    
    <input
    type="text"
    id="full_name"
    required
    class="w-full border border-gray-300 rounded-lg p-3"
    />
    </div>

    <!-- EMAIL -->
    <div>
    <label class="block text-sm font-medium mb-1">
    Email
    </label>
    
    <input
    type="email"
    id="email"
    required
    class="w-full border border-gray-300 rounded-lg p-3"
    />
    </div>

    <!-- PHONE -->
    <div>
    <label class="block text-sm font-medium mb-1">
    Phone Number
    </label>
    
    <input
    type="text"
    id="phone"
    required
    class="w-full border border-gray-300 rounded-lg p-3"
    />
    </div>

    <!-- ZONE -->
    <div>
    <label class="block text-sm font-medium mb-1">
    Zone
    </label>
    
    <select
    id="zone"
    required
    class="w-full border border-gray-300 rounded-lg p-3 bg-white"
    >
        <option value="">Select Zone</option>
        <option value="East">East (Donholm, Outering)</option>
        <option value="West">West (Karen, Upperhill)</option>
        <option value="North">North (Roysambu, Kasarani)</option>
        <option value="South">South (Lang’ata, Embakasi)</option>
    </select>
    </div>
    
    <!-- PASSWORD -->
    <div>
    <label class="block text-sm font-medium mb-1">
    Password
    </label>
    
    <input
    type="password"
    id="password"
    required
    class="w-full border border-gray-300 rounded-lg p-3"
    />
    </div> 

    <button
    type="submit"
    class="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
    >
    Create Account
    </button>
    
    </form>
    
    <p class="text-center mt-4 text-sm text-gray-500">
    Already have an account?
    
    <a href="/login" data-link class="text-green-600 font-medium">
    Login
    </a>
    
    </p>
    
    </div>
    
    </section>
    `
}