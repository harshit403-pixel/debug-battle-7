import { useEffect, useState, type ReactNode } from "react";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router";
import {
  loginUser,
  logoutUser,
  refreshToken,
  registerUser,
  authStore,
  type User,
} from "./api";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import AdminPage from "./pages/AdminPage";
import ProductPage from "./pages/ProductPage";

function Protected({
  user,
  children,
}: {
  user: User | null;
  children: ReactNode;
}) {
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [user, setUser] = useState<User | null>(authStore.getUser());
  const [booting, setBooting] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let active = true;

    const boot = async () => {
      const storedUser = authStore.getUser();
      const storedRefreshToken = authStore.getRefreshToken();

      if (!storedUser || !storedRefreshToken) {
        authStore.clear();
        if (active) {
          setUser(null);
          setBooting(false);
        }
        return;
      }

      try {
        const response = await refreshToken({
          refreshToken: storedRefreshToken,
        });

        authStore.setTokens(
          response.data.accessToken,
          response.data.refreshToken
        );

        if (active) {
          setUser(authStore.getUser());
        }
      } catch {
        authStore.clear();
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setBooting(false);
        }
      }
    };

    void boot();

    return () => {
      active = false;
    };
  }, []);

  const onLogin = async (email: string, password: string) => {
    const response = await loginUser({ email, password });

    authStore.setSession(
      response.data.user,
      response.data.accessToken,
      response.data.refreshToken
    );

    setUser(response.data.user);
    navigate("/");
  };

  const onRegister = async (
    name: string,
    email: string,
    password: string
  ) => {
    const response = await registerUser({ name, email, password });

    authStore.setSession(
      response.data.user,
      response.data.accessToken,
      response.data.refreshToken
    );

    setUser(response.data.user);
    navigate("/");
  };

  const onLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logoutUser({
        refreshToken: authStore.getRefreshToken() ?? undefined,
      });
    } finally {
      authStore.clear();
      setUser(null);
      setLoggingOut(false);
      navigate("/login");
    }
  };

  if (booting) {
    return <div className="center-screen">Restoring your session…</div>;
  }

  const showNav = !["/login", "/register"].includes(location.pathname);

  return (
    <>
      {showNav && (
        <header className="nav">
          <Link to="/" className="brand">
            minimal.shop
          </Link>

          <nav>
            <Link to="/">Shop</Link>
            {user && <Link to="/cart">Cart</Link>}
            {user && <Link to="/orders">Orders</Link>}
            {user?.role === "admin" && <Link to="/admin">Admin</Link>}
          </nav>

          <div className="nav-user">
            {user ? (
              <>
                <span>{user.name}</span>
                <button
                  className="ghost"
                  onClick={() => void onLogout()}
                  disabled={loggingOut}
                >
                  {loggingOut ? "Logging out…" : "Logout"}
                </button>
              </>
            ) : (
              <Link className="button small" to="/login">
                Login
              </Link>
            )}
          </div>
        </header>
      )}

      <main className="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/login"
            element={<LoginPage onSubmit={onLogin} />}
          />
          <Route
            path="/register"
            element={<RegisterPage onSubmit={onRegister} />}
          />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route
            path="/cart"
            element={
              <Protected user={user}>
                <CartPage />
              </Protected>
            }
          />
          <Route
            path="/orders"
            element={
              <Protected user={user}>
                <OrdersPage />
              </Protected>
            }
          />
          <Route
            path="/admin"
            element={
              user?.role === "admin" ? (
                <AdminPage />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
