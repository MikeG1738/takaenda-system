import { Navbar } from "../components/Navbar.js";


export function MainLayout(content) {
    return `
 ${Navbar()}
 <div class="h-16"></div>
 ${content}
 `
}
