import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const ChevronDown = Icons['ChevronDown'] || Icons['HelpCircle'];
const Code2 = Icons['Code2'] || Icons['HelpCircle'];

const TABS = [
  {
    id: 'csharp',
    label: 'C#',
    icon: 'Braces',
    snippet: `using HydraAuth;

var client = new HydraClient(new HydraOptions {
    ApiKey = "hk_live_xxxxxxxxxxxx",
    Region  = Region.UsEast1,
});

var session = await client.Auth.CreateSessionAsync(new SessionRequest {
    UserId   = "usr_01HX3K",
    Scopes   = new[] { "read", "write" },
    ExpiresIn = TimeSpan.FromHours(8),
});

Console.WriteLine($"Token: {session.AccessToken}");`,
  },
  {
    id: 'cpp',
    label: 'C++',
    icon: 'Terminal',
    snippet: `#include <hydra/client.hpp>

int main() {
    hydra::Client client(
        hydra::Options{}
            .api_key("hk_live_xxxxxxxxxxxx")
            .region(hydra::Region::UsEast1)
    );

    auto session = client.auth().create_session({
        .user_id   = "usr_01HX3K",
        .scopes    = {"read", "write"},
        .expires_in = std::chrono::hours(8),
    });

    std::cout << "Token: " << session.access_token() << std::endl;
    return 0;
}`,
  },
  {
    id: 'python',
    label: 'Python',
    icon: 'FileCode',
    snippet: `from hydra_auth import HydraClient, SessionRequest
from datetime import timedelta

client = HydraClient(
    api_key="hk_live_xxxxxxxxxxxx",
    region="us-east-1",
)

session = client.auth.create_session(
    SessionRequest(
        user_id="usr_01HX3K",
        scopes=["read", "write"],
        expires_in=timedelta(hours=8),
    )
)

print(f"Token: {session.access_token}")`,
  },
  {
    id: 'java',
    label: 'Java',
    icon: 'Coffee',
    snippet: `import dev.hydraauth.HydraClient;
import dev.hydraauth.models.SessionRequest;

public class Main {
    public static void main(String[] args) throws Exception {
        HydraClient client = HydraClient.builder()
            .apiKey("hk_live_xxxxxxxxxxxx")
            .region("us-east-1")
            .build();

        SessionRequest req = SessionRequest.builder()
            .userId("usr_01HX3K")
            .scopes(List.of("read", "write"))
            .expiresInHours(8)
            .build();

        Session session = client.auth().createSession(req).get();
        System.out.println("Token: " + session.getAccessToken());
    }
}`,
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    icon: 'Zap',
    snippet: `import { HydraClient } from '@hydraauth/node';

const client = new HydraClient({
  apiKey: 'hk_live_xxxxxxxxxxxx',
  region: 'us-east-1',
});

const session = await client.auth.createSession({
  userId: 'usr_01HX3K',
  scopes: ['read', 'write'],
  expiresIn: '8h',
});

console.log('Token:', session.accessToken);`,
  },
  {
    id: 'php',
    label: 'PHP',
    icon: 'Globe',
    snippet: `<?php
use HydraAuth\\HydraClient;
use HydraAuth\\Models\\SessionRequest;

$client = new HydraClient([
    'api_key' => 'hk_live_xxxxxxxxxxxx',
    'region'  => 'us-east-1',
]);

$request = new SessionRequest([
    'user_id'    => 'usr_01HX3K',
    'scopes'     => ['read', 'write'],
    'expires_in' => '8h',
]);

$session = $client->auth()->createSession($request);
echo 'Token: ' . $session->accessToken;`,
  },
];

function tokenize(code) {
  const lines = code.split('\n');
  return lines.map((line, lineIdx) => {
    const parts = [];
    let remaining = line;
    let key = 0;

    const patterns = [
      { regex: /^(\/\/.*|#.*|(\/\*[\s\S]*?\*\/))/, className: 'text-slate-500 italic' },
      { regex: /^("[^"]*"|'[^']*'|`[^`]*`)/, className: 'text-emerald-400' },
      { regex: /^\b(import|from|export|const|let|var|async|await|return|new|using|var|public|static|void|int|auto|std|class|public|string|bool|true|false|null|None|def|self|print|echo|use|namespace|include|package|throws|Exception|List|of|get|build|builder)\b/, className: 'text-[#16d5e6]' },
      { regex: /^\b([A-Z][a-zA-Z0-9_]*)\b/, className: 'text-[#ff7a59]' },
      { regex: /^\b([a-z][a-zA-Z0-9_]*)(?=\()/, className: 'text-yellow-300' },
      { regex: /^\b(\d+(\.\d+)?)\b/, className: 'text-purple-300' },
      { regex: /^[{}()\[\]<>;:,\.=!+\-*\/&|^%~@#]/, className: 'text-slate-400' },
    ];

    while (remaining.length > 0) {
      let matched = false;
      for (const { regex, className } of patterns) {
        const m = remaining.match(regex);
        if (m) {
          parts.push(
            <span key={key++} className={className}>
              {m[0]}
            </span>
          );
          remaining = remaining.slice(m[0].length);
          matched = true;
          break;
        }
      }
      if (!matched) {
        parts.push(<span key={key++} className="text-slate-300">{remaining[0]}</span>);
        remaining = remaining.slice(1);
      }
    }

    return (
      <div key={lineIdx} className="flex">
        <span className="select-none w-10 shrink-0 text-right pr-4 text-slate-600 text-xs leading-6">
          {lineIdx + 1}
        </span>
        <span className="leading-6">{parts}</span>
      </div>
    );
  });
}

export default function SdksupportTabs() {
  const [activeId, setActiveId] = useState('nodejs');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [direction, setDirection] = useState(1);
  const [prevId, setPrevId] = useState(null);

  const activeTab = TABS.find((t) => t?.id === activeId) || TABS[0];

  function handleSelect(tab) {
    if (tab?.id === activeId) {
      setDropdownOpen(false);
      return;
    }
    const currentIdx = TABS.findIndex((t) => t?.id === activeId);
    const nextIdx = TABS.findIndex((t) => t?.id === tab?.id);
    setDirection(nextIdx > currentIdx ? 1 : -1);
    setPrevId(activeId);
    setActiveId(tab?.id);
    setDropdownOpen(false);
  }

  const slideVariants = {
    enter: (dir) => ({ x: dir * 40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir * -40, opacity: 0 }),
  };

  return (
    <section className="relative w-full py-24 overflow-hidden" aria-label="SDK Support Tabs">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[#0b0d14]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20 blur-3xl bg-[#16d5e6]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] rounded-full opacity-10 blur-3xl bg-[#ff7a59]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{}}
        />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#16d5e6]/20 bg-[#16d5e6]/5 mb-6">
            <Code2 className="w-4 h-4 text-[#16d5e6]" />
            <span data-imagine-id="sdksupporttabs-badge" className="text-[#16d5e6] text-xs font-mono tracking-widest uppercase">
              SDK Coverage
            </span>
          </div>
          <h2
            data-imagine-id="sdksupporttabs-heading"
            className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
          >
            Every Stack,{' '}
            <span className="text-[#16d5e6]">Covered.</span>
          </h2>
          <p
            data-imagine-id="sdksupporttabs-subheading"
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            First-class SDKs for the languages your team already uses. Drop in and authenticate in minutes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm shadow-2xl overflow-hidden"
        >
          <div className="hidden sm:flex items-end border-b border-white/[0.07] px-2 pt-2 relative overflow-x-auto">
            {TABS.map((tab) => {
              const TabIcon = Icons[tab?.icon] || Icons['HelpCircle'];
              const isActive = tab?.id === activeId;
              return (
                <button
                  key={tab?.id}
                  onClick={() => handleSelect(tab)}
                  data-imagine-id={`sdksupporttabs-tab-${tab?.id}`}
                  aria-selected={isActive}
                  role="tab"
                  className={`relative flex items-center gap-2 px-5 py-3 rounded-t-lg font-mono text-sm font-medium transition-all duration-200 whitespace-nowrap focus:outline-none ${
                    isActive
                      ? 'text-[#16d5e6] bg-[#16d5e6]/5'
                      : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.04]'
                  }`}
                >
                  <TabIcon className="w-4 h-4 shrink-0" />
                  {tab?.label}
                  {isActive && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#16d5e6] rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="sm:hidden border-b border-white/[0.07] px-4 py-3">
            <button
              onClick={() => setDropdownOpen((v) => !v)}
              data-imagine-id="sdksupporttabs-dropdown-trigger"
              aria-expanded={dropdownOpen}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-white/[0.06] border border-white/[0.08] text-sm font-mono text-[#16d5e6] focus:outline-none"
            >
              <span className="flex items-center gap-2">
                {(() => {
                  const I = Icons[activeTab?.icon] || Icons['HelpCircle'];
                  return <I className="w-4 h-4" />;
                })()}
                {activeTab?.label}
              </span>
              <motion.span
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </motion.span>
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="mt-2 rounded-xl border border-white/[0.08] bg-[#0f1120] overflow-hidden divide-y divide-white/[0.05]"
                >
                  {TABS.map((tab) => {
                    const DropIcon = Icons[tab?.icon] || Icons['HelpCircle'];
                    const isActive = tab?.id === activeId;
                    return (
                      <button
                        key={tab?.id}
                        onClick={() => handleSelect(tab)}
                        data-imagine-id={`sdksupporttabs-dropdown-item-${tab?.id}`}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-mono transition-colors ${
                          isActive
                            ? 'text-[#16d5e6] bg-[#16d5e6]/10'
                            : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        <DropIcon className="w-4 h-4 shrink-0" />
                        {tab?.label}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative bg-[#080a10] min-h-[360px] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-8 flex items-center px-4 gap-2 border-b border-white/[0.05] bg-[#080a10]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57] opacity-80" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e] opacity-80" />
              <span className="w-3 h-3 rounded-full bg-[#28c840] opacity-80" />
              <span
                data-imagine-id="sdksupporttabs-filename"
                className="ml-3 text-xs font-mono text-slate-500"
              >
                {activeTab?.id === 'csharp' && 'HydraAuth.cs'}
                {activeTab?.id === 'cpp' && 'main.cpp'}
                {activeTab?.id === 'python' && 'auth.py'}
                {activeTab?.id === 'java' && 'Main.java'}
                {activeTab?.id === 'nodejs' && 'auth.js'}
                {activeTab?.id === 'php' && 'auth.php'}
              </span>
            </div>

            <div className="pt-8 overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeId}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="px-4 py-5 overflow-x-auto"
                >
                  <pre
                    data-imagine-id={`sdksupporttabs-snippet-${activeId}`}
                    className="text-xs md:text-sm font-mono leading-6 select-text"
                    aria-label={`${activeTab?.label} code snippet`}
                  >
                    {tokenize(activeTab?.snippet || '')}
                  </pre>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-t border-white/[0.06] bg-white/[0.02]">
            <p
              data-imagine-id="sdksupporttabs-footer-note"
              className="text-xs font-mono text-slate-500"
            >
              <span className="text-[#16d5e6]">$</span> npm install @hydraauth/{activeTab?.id === 'nodejs' ? 'node' : activeTab?.id}
            </p>
            <a
              href="https://docs.hydraauth.dev"
              target="_blank"
              rel="noopener noreferrer"
              data-imagine-id="sdksupporttabs-docs-link"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-[#16d5e6] transition-colors duration-200"
            >
              View {activeTab?.label} docs
              {(() => {
                const Arrow = Icons['ArrowUpRight'] || Icons['HelpCircle'];
                return <Arrow className="w-3 h-3" />;
              })()}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
