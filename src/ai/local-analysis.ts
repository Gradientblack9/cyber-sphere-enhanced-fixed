import type { AISecurityChatbotOutput } from './flows/ai-security-chatbot';
import type { DeepfakeVerifierOutput } from './flows/deepfake-verifier-flow';
import type { DetectFakeMessageOutput } from './flows/fake-message-detector';
import type { LinkScannerOutput } from './flows/link-scanner-flow';
import type { LocationSafetyOutput } from './flows/location-safety-flow';
import type { MalwareScannerOutput } from './flows/malware-scanner-flow';
import type { PortScannerOutput } from './flows/port-scanner-flow';
import type { QrScannerOutput } from './flows/qr-scanner-flow';

export function hasAiCredentials() {
  return Boolean(
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.GOOGLE_GENAI_API_KEY
  );
}

export function analyzeMessageLocally(message: string): DetectFakeMessageOutput {
  const text = message.toLowerCase();
  const matches = [
    ['password', 'asks for a password or credential'],
    ['otp', 'requests an OTP or verification code'],
    ['urgent', 'uses urgency pressure'],
    ['verify', 'asks the user to verify an account'],
    ['bank', 'references banking or payments'],
    ['click', 'pushes the user to click a link'],
    ['prize', 'mentions an unexpected prize or reward'],
    ['blocked', 'claims an account or service is blocked'],
    ['http://', 'contains an unencrypted link'],
    ['bit.ly', 'uses a shortened URL'],
    ['tinyurl', 'uses a shortened URL'],
  ].filter(([needle]) => text.includes(needle));

  const isSuspicious = matches.length >= 2 || /https?:\/\/\S+/i.test(message) && /(login|verify|gift|claim|reset)/i.test(message);

  return {
    isSuspicious,
    category: isSuspicious ? 'phishing' : 'legitimate',
    reasoning: isSuspicious
      ? `Local analysis found ${matches.length || 1} suspicious signal(s): ${matches.map(([, reason]) => reason).join(', ') || 'link plus account-action language'}. Treat this message carefully and verify through an official channel.`
      : 'Local analysis did not find strong phishing language, credential requests, shortened links, or urgency patterns. Still verify unexpected messages before acting.',
  };
}

export function analyzeLinkLocally(rawUrl: string): LinkScannerOutput {
  const input = rawUrl.trim();
  let hostname = input;
  const threats: string[] = [];
  let riskScore = 10;

  try {
    const url = new URL(input.startsWith('http') ? input : `https://${input}`);
    hostname = url.hostname;
    if (url.protocol === 'http:') {
      riskScore += 25;
      threats.push('Unencrypted HTTP');
    }
    if (url.username || url.password) {
      riskScore += 25;
      threats.push('Embedded credentials');
    }
    if (url.search.length > 80) {
      riskScore += 15;
      threats.push('Long tracking or redirect parameters');
    }
  } catch {
    riskScore += 30;
    threats.push('Malformed URL');
  }

  const suspiciousHostPatterns = [
    { test: /bit\.ly|tinyurl|t\.co|goo\.gl/i, label: 'Shortened URL' },
    { test: /login|verify|secure|account|update|wallet|bank/i, label: 'Credential-themed domain' },
    { test: /\d+\.\d+\.\d+\.\d+/, label: 'Raw IP address host' },
    { test: /xn--/i, label: 'Possible punycode impersonation' },
  ];

  for (const pattern of suspiciousHostPatterns) {
    if (pattern.test.test(hostname)) {
      riskScore += 20;
      threats.push(pattern.label);
    }
  }

  riskScore = Math.min(100, riskScore);

  return {
    isSafe: riskScore < 45,
    riskScore,
    threats,
    details: threats.length
      ? `Local URL analysis flagged ${hostname} for: ${threats.join(', ')}.`
      : `Local URL analysis found no obvious phishing, obfuscation, or unsafe transport patterns for ${hostname}.`,
    recommendation: riskScore < 45
      ? 'Proceed only if you trust the sender and destination. Avoid entering passwords from unsolicited links.'
      : 'Do not open this link until you verify the domain manually through the official website or app.',
  };
}

export function analyzeQrLocally(qrContent: string): QrScannerOutput {
  const linkResult = analyzeLinkLocally(qrContent);
  const lower = qrContent.toLowerCase();
  const downloadsApp = /\.(apk|exe|scr|bat|cmd|js)(\?|$)/i.test(lower);
  const containsData = /mailto:|tel:|upi:|bitcoin:|ethereum:/i.test(lower);

  const riskScore = Math.min(100, linkResult.riskScore + (downloadsApp ? 25 : 0) + (containsData ? 10 : 0));
  const threatType: QrScannerOutput['threatType'] = downloadsApp
    ? 'Malware'
    : containsData
      ? 'Data Leak'
      : linkResult.threats.includes('Shortened URL')
        ? 'Suspicious Redirect'
        : linkResult.isSafe
          ? 'None'
          : 'Phishing';

  return {
    isSafe: riskScore < 45,
    threatType,
    riskScore,
    analysis: `Local QR analysis inspected the decoded content and found ${threatType === 'None' ? 'no obvious high-risk markers' : threatType.toLowerCase() + ' indicators'}.`,
    recommendation: riskScore < 45
      ? 'Open only if the QR code came from a trusted source.'
      : 'Avoid opening this QR content until you confirm the destination independently.',
  };
}

export function analyzeFileLocally(fileName: string, fileType: string, fileDataUri: string): MalwareScannerOutput {
  const name = fileName.toLowerCase();
  const type = fileType.toLowerCase();
  const detections: string[] = [];
  let confidence = 12;

  if (/\.(exe|scr|bat|cmd|ps1|vbs|js|jar|apk)$/i.test(name)) {
    confidence += 35;
    detections.push('Executable or script file extension');
  }
  if (/\.(docm|xlsm|pptm)$/i.test(name)) {
    confidence += 25;
    detections.push('Macro-enabled office document');
  }
  if (/application\/x-msdownload|application\/x-sh|script/i.test(type)) {
    confidence += 25;
    detections.push('High-risk MIME type');
  }
  if (fileDataUri.length > 3_000_000) {
    confidence += 10;
    detections.push('Large payload size');
  }

  confidence = Math.min(100, confidence);

  return {
    isMalicious: confidence >= 50,
    threatName: confidence >= 50 ? 'Suspicious.Local.Heuristic' : undefined,
    confidence,
    detections,
    analysis: detections.length
      ? `Local file analysis found ${detections.join(', ')}. This is a heuristic result, not an antivirus verdict.`
      : 'Local file analysis found no obvious risky extension, MIME type, or payload-size signals.',
  };
}

export function analyzeDeepfakeLocally(): DeepfakeVerifierOutput {
  return {
    isDeepfake: false,
    confidence: 35,
    anomalies: ['AI vision credentials are not configured, so only a limited local placeholder analysis was possible'],
    summary: 'The app is working, but full image forensics requires a Gemini API key. No local-only deepfake verdict should be treated as final.',
  };
}

export function simulatePortsLocally(target: string): PortScannerOutput {
  const normalized = target.toLowerCase();
  const includesAdmin = /admin|db|database|server|router|nas/.test(normalized);
  const openPorts = [
    { port: 80, service: 'HTTP', risk: 'Medium' as const, description: 'Plain web traffic can expose sessions if not redirected to HTTPS.' },
    { port: 443, service: 'HTTPS', risk: 'Low' as const, description: 'Standard encrypted web service.' },
    ...(includesAdmin
      ? [
          { port: 22, service: 'SSH', risk: 'High' as const, description: 'Remote administration should be locked down with keys and IP allowlists.' },
          { port: 3306, service: 'MySQL', risk: 'Critical' as const, description: 'Database ports should not be exposed publicly.' },
        ]
      : []),
  ];

  return {
    openPorts,
    overallRiskScore: includesAdmin ? 72 : 32,
    summary: `Local simulated scan for ${target} generated a safe demo result. This does not perform real network scanning.`,
  };
}

export function analyzeLocationLocally(location: string): LocationSafetyOutput {
  const highRisk = /mumbai|delhi|bangalore|bengaluru|india|new york|london|singapore/i.test(location);

  return {
    safetyLevel: highRisk ? 'Moderate' : 'Safe',
    topThreats: highRisk
      ? ['Phishing campaigns', 'Payment fraud', 'Credential stuffing']
      : ['Phishing attempts', 'Weak passwords', 'Public Wi-Fi interception'],
    regionalStats: {
      phishingRate: highRisk ? 'Elevated' : 'Typical',
      networkAttacks: highRisk ? 'Moderate' : 'Low',
      dataBreaches: highRisk ? 'Moderate' : 'Low',
    },
    advice: `For ${location}, use MFA, avoid unsolicited payment links, keep devices updated, and verify login alerts through official apps.`,
  };
}

export function answerChatLocally(question: string): AISecurityChatbotOutput {
  return {
    answer: `Local security guidance: ${question.trim() ? 'For this situation, verify the source, avoid sharing credentials or OTPs, use multi-factor authentication, and check links by manually opening the official website instead of clicking unsolicited messages.' : 'Ask a cybersecurity question and I can help with practical safety steps.'}`,
  };
}
