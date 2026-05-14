export function LoginForm(){

    return `
    
    <section class="min-h-screen flex items-center justify-center bg-gray-100">
    
    <div class="bg-white p-10 rounded-xl shadow-lg w-full max-w-md">
    
    <h2 class="text-3xl font-bold text-center mb-6">
    Login
    </h2>
    
    <form id="loginForm" class="space-y-5">
    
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
    Login
    </button>
    
    </form>
    
    <p class="text-center mt-4 text-sm text-gray-500">
    
    Don't have an account?
    
    <a href="/signup" data-link class="text-green-600 font-medium">
    Sign up
    </a>
    
    </p>
    
    </div>
    
    </section>
    
    `
    
}