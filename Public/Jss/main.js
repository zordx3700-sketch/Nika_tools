// Routes by auth state only. Login and Home never import each other.
import { watchAuth, logout } from "./services/auth.service.js";
import { mountLogin } from "./ui/login.js";
import { mountHome } from "./home/home.placeholder.js";
const root = document.getElementById("app");
watchAuth(user => user ? mountHome(root, { user, onLogout: logout }) : mountLogin(root));
