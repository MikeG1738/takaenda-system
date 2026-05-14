export function Navbar() {
  return `
  <header class="fixed top-0 left-0 w-full bg-gray-100 border-b  z-50">
    <div class="container mx-auto flex items-center justify-between h-16 px-4">
      <a href="/">
      <div class="text-2xl font-bold text-primary">
        Takaenda
      </div>
      </a>
      
      <nav class="hidden md:flex items-center gap-8">
        <a href="/" [data-link] class="text-muted hover:text-primary transition">Home</a>
        <a href="#features" [data-link] class="text-muted hover:text-primary transition">Features</a>
        <a href="#about" [data-link] class="text-muted hover:text-primary transition">About</a>
        <a href="#pricing" [data-link] class="text-muted hover:text-primary transition">Pricing</a>
        <a href="/login">
        <button [data-link] class="btn-primary text-white px-3 py-1 rounded">
          Login
        </button>
        </a>
      </nav>

      <button id="menu-btn" class="md:hidden text-2xl text-primary">
        ☰
      </button>
    </div>

    <div id="mobile-menu" class="hidden border-t bg-white">
      <div class="flex flex-col p-6 gap-4">
        <a href="#" class="text-muted hover:text-primary transition">Home</a>
        <a href="#" class="text-muted hover:text-primary transition">Services</a>
        <a href="#" class="text-muted hover:text-primary transition">About</a>
        <a href="#" class="text-muted hover:text-primary transition">Contact</a>
      </div>
    </div>
  </header>
  `;
}