
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  Zap,
  Lock,
  CheckCircle2,
  Users,
  Command,
} from 'lucide-react';

import LoginForm from '../components/Loginform';
import RegisterForm from '../components/RegistrationFrom';

function AuthPage() {
  const [activeTab, setActiveTab] = useState('login');
  const isLogin = activeTab === 'login';

  return (
    <div className="bg-[#111318] text-[#e2e2e9] min-h-screen flex flex-col relative overflow-x-hidden">

      {/* Ambient Violet Glow */}
      <div className="pointer-events-none fixed inset-0 ambient-glow z-0" />

      {/* Header */}
      <header className="relative z-30 w-full bg-[#111318]/95 backdrop-blur-sm border-b border-[#474554]">
        <div className="flex justify-between items-center w-full px-6 sm:px-8 h-12 max-w-7xl mx-auto">

          <Link to="/" className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#282a2f] border border-[#474554] flex items-center justify-center text-[#c6bfff]">
              <Command className="w-3.5 h-3.5" />
            </span>

            <span className="text-base font-bold tracking-tight">
              Nexus<span className="text-[#8c80ff]">.</span>
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium text-[#c8c4d7] hover:text-white hover:bg-[#282a2f] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to home
          </Link>

        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-4 lg:py-3">

        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">

          {/* LEFT: Authentication */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">

            <div className="bg-[#1a1b21] border border-[#474554]/60 rounded-xl p-5 sm:p-6 shadow-2xl">

              {/* Auth Heading */}
              <div className="mb-4">

                <span className="text-[9px] uppercase tracking-widest font-semibold text-[#c6bfff]">
                  Your workspace starts here
                </span>

                <h1 className="text-xl sm:text-2xl font-semibold text-[#e2e2e9] mt-1.5 tracking-tight">
                  {isLogin ? 'Welcome back' : 'Create your Nexus account'}
                </h1>

                <p className="text-[11px] leading-relaxed text-[#928ea0] mt-1.5">
                  {isLogin
                    ? 'Sign in and pick up right where your team left off.'
                    : 'Bring your team, projects, and ideas together in one connected workspace.'}
                </p>

              </div>

              {/* Login / Register Tabs */}
              <div
                className="bg-[#0c0e13] p-1 rounded-lg border border-[#474554]/50 grid grid-cols-2 mb-4"
                role="tablist"
                aria-label="Authentication mode"
              >

                <button
                  type="button"
                  role="tab"
                  aria-selected={isLogin}
                  onClick={() => setActiveTab('login')}
                  className={`py-1.5 px-3 rounded-md text-xs font-medium transition-all duration-150 ${
                    isLogin
                      ? 'bg-[#1e1f25] text-[#e2e2e9] border border-[#474554]/50 shadow-sm'
                      : 'text-[#928ea0] hover:text-white border border-transparent'
                  }`}
                >
                  Sign In
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={!isLogin}
                  onClick={() => setActiveTab('register')}
                  className={`py-1.5 px-3 rounded-md text-xs font-medium transition-all duration-150 ${
                    !isLogin
                      ? 'bg-[#1e1f25] text-[#e2e2e9] border border-[#474554]/50 shadow-sm'
                      : 'text-[#928ea0] hover:text-white border border-transparent'
                  }`}
                >
                  Create Account
                </button>

              </div>

              {/* Actual Authentication Forms */}
              <div className="auth-form-compact">
                {isLogin ? <LoginForm /> : <RegisterForm />}
              </div>

              {/* Terms */}
              <div className="mt-4 pt-3 border-t border-[#474554]/40">
                <p className="text-center text-[9px] leading-relaxed text-[#928ea0]">
                  By continuing, you agree to Nexus's{' '}
                  <Link to="/terms" className="text-[#c6bfff] hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="text-[#c6bfff] hover:text-white transition-colors">
                    Privacy Policy
                  </Link>.
                </p>
              </div>

            </div>

            {/* Bottom Text */}
            <p className="text-center text-[11px] text-[#928ea0] mt-3">
              {isLogin ? 'New to Nexus? ' : 'Already have an account? '}

              <button
                type="button"
                onClick={() => setActiveTab(isLogin ? 'register' : 'login')}
                className="text-[#c6bfff] hover:text-white font-medium transition-colors"
              >
                {isLogin ? 'Create your account' : 'Sign in instead'}
              </button>
            </p>

          </div>

          {/* RIGHT: Product Showcase */}
          <div className="lg:col-span-7 hidden lg:flex flex-col justify-center items-center pl-5">

            <div className="max-w-lg w-full">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#8c80ff]/10 border border-[#8c80ff]/25 text-[#c6bfff] text-[9px] font-semibold tracking-wide mb-3">
                <Sparkles className="w-3 h-3" />
                THE CONNECTED WORKSPACE
              </div>

              {/* Main Heading */}
              <h2 className="text-[28px] leading-[34px] tracking-[-0.03em] font-semibold text-[#e2e2e9] mb-2">
                Everything your team needs.
                <span className="text-[#a99fff]"> One connected workspace.</span>
              </h2>

              <p className="text-xs leading-[19px] text-[#c8c4d7] mb-4">
                From planning your next sprint to collaborating in real time,
                Nexus brings your projects, communication, and AI assistance
                together so your team can focus on building great things.
              </p>

              {/* Product Preview */}
              <div className="bg-[#1a1b21]/80 backdrop-blur-xl border border-[#474554]/60 rounded-xl p-4 shadow-2xl space-y-3">

                {/* Preview Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#474554]/40">

                  <div className="flex items-center gap-2.5">

                    <div className="w-8 h-8 rounded-lg bg-[#4f319c]/60 border border-[#c6bfff]/30 flex items-center justify-center text-[#c6bfff]">
                      <Sparkles className="w-4 h-4" />
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#e2e2e9]">
                        Meet Ines AI
                      </h3>
                      <p className="text-[9px] text-[#928ea0]">
                        Your intelligent workspace assistant
                      </p>
                    </div>

                  </div>

                  <span className="flex items-center gap-1.5 text-[9px] font-medium text-[#c6bfff]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8c80ff]" />
                    Always ready
                  </span>

                </div>

                {/* AI Message */}
                <div className="bg-[#0c0e13]/80 border border-[#474554]/40 rounded-lg p-3">

                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-3 h-3 text-[#c6bfff]" />
                    <span className="text-[9px] font-semibold text-[#c6bfff]">
                      INES AI
                    </span>
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#e2e2e9]">
                    Your team's workspace, projects, and tasks come together
                    in one place. Let's turn your next idea into progress.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">

                    <span className="px-2 py-1 rounded-md bg-[#8c80ff]/10 text-[#c6bfff] text-[9px]">
                      Project insights
                    </span>

                    <span className="px-2 py-1 rounded-md bg-[#8c80ff]/10 text-[#c6bfff] text-[9px]">
                      Smart assistance
                    </span>

                    <span className="px-2 py-1 rounded-md bg-[#8c80ff]/10 text-[#c6bfff] text-[9px]">
                      Team productivity
                    </span>

                  </div>

                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-2 gap-2">

                  <div className="bg-[#0c0e13]/80 border border-[#474554]/40 rounded-lg p-3">
                    <Users className="w-3.5 h-3.5 text-[#c6bfff] mb-2" />

                    <h4 className="text-[10px] font-semibold text-[#e2e2e9]">
                      Team Collaboration
                    </h4>

                    <p className="text-[9px] text-[#928ea0] mt-1">
                      Work together without switching tools.
                    </p>
                  </div>

                  <div className="bg-[#0c0e13]/80 border border-[#474554]/40 rounded-lg p-3">
                    <Zap className="w-3.5 h-3.5 text-[#c6bfff] mb-2" />

                    <h4 className="text-[10px] font-semibold text-[#e2e2e9]">
                      Real-Time Updates
                    </h4>

                    <p className="text-[9px] text-[#928ea0] mt-1">
                      Stay connected with your team.
                    </p>
                  </div>

                </div>

                {/* Bottom Trust Indicators */}
                <div className="pt-1 flex flex-wrap items-center gap-3">

                  <div className="flex items-center gap-1.5 text-[9px] text-[#c8c4d7]">
                    <CheckCircle2 className="w-3 h-3 text-[#c6bfff]" />
                    <span>One connected workspace</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[9px] text-[#c8c4d7]">
                    <Lock className="w-3 h-3 text-[#c6bfff]" />
                    <span>Built for modern teams</span>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-[#474554]/40 py-2.5 px-6 sm:px-8">

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[9px] text-[#928ea0]">

          <span>© {new Date().getFullYear()} Nexus. All rights reserved.</span>

          <span>Everything your team needs. One connected workspace.</span>

        </div>

      </footer>

    </div>
  );
}

export default AuthPage;
