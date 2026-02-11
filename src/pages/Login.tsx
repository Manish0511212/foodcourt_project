import { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock, Mail, AlertCircle } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const pullStartRef = useRef<number | null>(null);
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleWirePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pullStartRef.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleWirePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pullStartRef.current === null || lampOn) return;
    const delta = e.clientY - pullStartRef.current;
    if (delta > 35) {
      setLampOn(true);
    }
  };

  const handleWirePointerUp = () => {
    pullStartRef.current = null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center px-4 py-12 overflow-hidden">
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          lampOn ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(255,211,77,0.35), rgba(0,0,0,0) 60%)',
        }}
      />

      <div className="max-w-md w-full relative z-10">
        <div className="bg-[#0f141b]/90 border border-white/10 rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-500 rounded-2xl mb-4">
              <span className="text-2xl">🍕</span>
            </div>
            <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
            <p className="text-gray-300 mt-2">Pull the lamp to turn on the light</p>
          </div>

          <div className="flex items-center justify-center mb-6">
            <div className="relative w-56 h-56">
              <div
                className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-28 bg-gray-500 cursor-grab"
                onPointerDown={handleWirePointerDown}
                onPointerMove={handleWirePointerMove}
                onPointerUp={handleWirePointerUp}
              />
              <div className="absolute left-1/2 -translate-x-1/2 top-6 w-36 h-24 bg-[#2b2f36] rounded-t-[70px] rounded-b-[24px]" />
              <div
                className={`absolute left-1/2 -translate-x-1/2 top-[78px] w-10 h-10 rounded-full transition-all duration-300 ${
                  lampOn
                    ? 'bg-[#ffd34d] shadow-[0_0_40px_10px_rgba(255,211,77,0.7)]'
                    : 'bg-[#2b2f36]'
                }`}
              />
              <div className="absolute left-1/2 -translate-x-1/2 top-[120px] w-2 h-20 bg-[#2f333a]" />
              <div className="absolute left-1/2 -translate-x-1/2 top-[188px] w-24 h-3 bg-[#1f232a] rounded-full" />
            </div>
          </div>

          {!lampOn && (
            <div className="text-center text-sm text-gray-400 mb-4">
              Pull the wire downward to reveal the login.
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-950/50 border border-red-500/30 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-200">{error}</p>
            </div>
          )}

          {lampOn && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-white/10 bg-[#0b1118] text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-white/10 bg-[#0b1118] text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          {lampOn && (
            <div className="mt-6 text-center">
              <p className="text-gray-300">
                Don't have an account?{' '}
                <Link to="/signup" className="text-orange-400 hover:text-orange-300 font-semibold">
                  Sign up
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
