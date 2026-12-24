'use client';

import React, { useState } from 'react';
import { BlueConnectModal } from '@blue-stellar/ui';
import { useAccount, useDisconnect } from '@blue-stellar/react';
import { BlueLogo } from './BlueLogo';
import {
  KeyIcon,
  ZapIcon,
  RocketIcon,
  TerminalIcon,
  SquareIcon,
  BanIcon,
  CopyIcon,
  CheckIcon,
} from './Icons';

type ShapePreset = 'neo-brutalist' | 'snowmotion' | 'neo-stark' | 'cyber-neon' | 'modern-pill' | 'minimal-wire';
type BackgroundStage = 'blueprint' | 'paper' | 'dark';
type HoverEffect = 'press' | 'lift' | 'invert' | 'none';
type IconType = 'square' | 'passkey' | 'lightning' | 'rocket' | 'terminal' | 'none';

export function ButtonCustomizer() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  // Customization States
  const [label, setLabel] = useState('CONNECT WITH PASSKEY');
  const [borderRadius, setBorderRadius] = useState<number>(0);
  const [borderWidth, setBorderWidth] = useState<number>(3);
  const [borderColor, setBorderColor] = useState<string>('#000000');
  const [shadowOffset, setShadowOffset] = useState<number>(4);
  const [shadowColor, setShadowColor] = useState<string>('#000000');
  const [bgColor, setBgColor] = useState<string>('#0052FF');
  const [textColor, setTextColor] = useState<string>('#FFFFFF');
  const [fontWeight, setFontWeight] = useState<number>(800);
  const [textTransform, setTextTransform] = useState<'lowercase' | 'uppercase' | 'capitalize'>('uppercase');
  const [letterSpacing, setLetterSpacing] = useState<string>('-0.02em');
  const [size, setSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('lg');
  const [fullWidth, setFullWidth] = useState<boolean>(false);
  const [hoverEffect, setHoverEffect] = useState<HoverEffect>('press');
  const [iconType, setIconType] = useState<IconType>('square');
  const [iconPosition, setIconPosition] = useState<'left' | 'right'>('left');

  const [stageBg, setStageBg] = useState<BackgroundStage>('paper');
  const [isSimulatedConnected, setIsSimulatedConnected] = useState<boolean>(false);
  const [isSimulatedLoading, setIsSimulatedLoading] = useState<boolean>(false);

  // Modal and Code Tabs
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState<'jsx' | 'tailwind' | 'css'>('jsx');
  const [copied, setCopied] = useState(false);

  // Presets Application
  const applyPreset = (preset: ShapePreset) => {
    switch (preset) {
      case 'neo-brutalist':
        setBorderRadius(0);
        setBorderWidth(3);
        setBorderColor('#000000');
        setShadowOffset(4);
        setShadowColor('#000000');
        setBgColor('#0052FF');
        setTextColor('#FFFFFF');
        setFontWeight(800);
        setTextTransform('uppercase');
        setLetterSpacing('-0.02em');
        setHoverEffect('press');
        setIconType('square');
        break;
      case 'snowmotion':
        setBorderRadius(0);
        setBorderWidth(3);
        setBorderColor('#000000');
        setShadowOffset(4);
        setShadowColor('#000000');
        setBgColor('#FFE600');
        setTextColor('#000000');
        setFontWeight(900);
        setTextTransform('uppercase');
        setLetterSpacing('0.04em');
        setHoverEffect('press');
        setIconType('passkey');
        setLabel('CONNECT TO SNOWMOTION');
        break;
      case 'neo-stark':
        setBorderRadius(0);
        setBorderWidth(3);
        setBorderColor('#000000');
        setShadowOffset(5);
        setShadowColor('#000000');
        setBgColor('#FFFFFF');
        setTextColor('#000000');
        setFontWeight(900);
        setTextTransform('uppercase');
        setHoverEffect('press');
        setIconType('square');
        break;
      case 'cyber-neon':
        setBorderRadius(0);
        setBorderWidth(2);
        setBorderColor('#000000');
        setShadowOffset(4);
        setShadowColor('#000000');
        setBgColor('#00F0FF');
        setTextColor('#000000');
        setFontWeight(800);
        setTextTransform('uppercase');
        setHoverEffect('lift');
        setIconType('lightning');
        break;
      case 'modern-pill':
        setBorderRadius(9999);
        setBorderWidth(2);
        setBorderColor('#0B0D12');
        setShadowOffset(0);
        setShadowColor('#000000');
        setBgColor('#0052FF');
        setTextColor('#FFFFFF');
        setFontWeight(600);
        setTextTransform('uppercase');
        setHoverEffect('none');
        setIconType('passkey');
        break;
      case 'minimal-wire':
        setBorderRadius(0);
        setBorderWidth(2);
        setBorderColor('#0B0D12');
        setShadowOffset(0);
        setShadowColor('#000000');
        setBgColor('transparent');
        setTextColor('#0B0D12');
        setFontWeight(700);
        setTextTransform('uppercase');
        setHoverEffect('invert');
        setIconType('terminal');
        break;
    }
  };

  // Render Icon
  const renderIcon = () => {
    switch (iconType) {
      case 'square':
        return <BlueLogo size={14} shadowOffset={1.5} />;
      case 'passkey':
        return <KeyIcon size={14} />;
      case 'lightning':
        return <ZapIcon size={14} />;
      case 'rocket':
        return <RocketIcon size={14} />;
      case 'terminal':
        return <TerminalIcon size={14} />;
      case 'none':
      default:
        return null;
    }
  };

  // Size Padding Mapping
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
    xl: 'px-8 py-4.5 text-lg',
  }[size];

  // Hover Effect Style
  const getHoverClass = () => {
    switch (hoverEffect) {
      case 'press':
        return 'transition-all active:translate-x-1 active:translate-y-1 active:shadow-none hover:-translate-x-0.5 hover:-translate-y-0.5';
      case 'lift':
        return 'transition-all hover:-translate-y-1 hover:shadow-lg active:translate-y-0';
      case 'invert':
        return 'transition-colors hover:!bg-ink hover:!text-paper';
      case 'none':
      default:
        return 'transition-opacity hover:opacity-90 active:opacity-100';
    }
  };

  // Dynamic Style for the Preview Button
  const buttonStyle: React.CSSProperties = {
    backgroundColor: bgColor,
    color: textColor,
    borderRadius: `${borderRadius}px`,
    borderWidth: `${borderWidth}px`,
    borderStyle: borderWidth > 0 ? 'solid' : 'none',
    borderColor: borderColor,
    boxShadow: shadowOffset > 0 ? `${shadowOffset}px ${shadowOffset}px 0px ${shadowColor}` : 'none',
    fontWeight: fontWeight,
    textTransform: textTransform,
    letterSpacing: letterSpacing,
  };

  // Code Generation
  const generateJsxCode = () => {
    return `<BlueConnectButton
  label="${label}"
  theme={{
    accentColor: '${bgColor}',
    accentColorForeground: '${textColor}',
    borderColor: '${borderColor}',
    borderWidth: '${borderWidth}px',
    borderRadius: '${borderRadius}px',
    boxShadow: '${shadowOffset > 0 ? `${shadowOffset}px ${shadowOffset}px 0px ${shadowColor}` : 'none'}',
    fontWeight: ${fontWeight},
    letterSpacing: '${letterSpacing}',
    textTransform: '${textTransform}',
  }}
/>`;
  };

  const generateTailwindCode = () => {
    const shadowClass =
      shadowOffset > 0 ? `shadow-[${shadowOffset}px_${shadowOffset}px_0px_${shadowColor}]` : '';
    const roundedClass =
      borderRadius === 0
        ? 'rounded-none'
        : borderRadius === 9999
        ? 'rounded-full'
        : `rounded-[${borderRadius}px]`;
    const borderClass =
      borderWidth > 0 ? `border-[${borderWidth}px] border-[${borderColor}]` : 'border-0';

    return `<button
  className="inline-flex items-center gap-2 ${sizeClasses} ${roundedClass} ${borderClass} ${shadowClass} bg-[${bgColor}] text-[${textColor}] font-[${fontWeight}] ${textTransform} tracking-[${letterSpacing}] transition-all active:translate-x-1 active:translate-y-1"
>
  ${iconType !== 'none' ? `<span className="icon">...</span>\n  ` : ''}<span>${label}</span>
</button>`;
  };

  const generateCssVariables = () => {
    return `:root {
  --blue-primary: ${bgColor};
  --blue-accent-foreground: ${textColor};
  --blue-border: ${borderColor};
  --blue-border-width: ${borderWidth}px;
  --blue-radius: ${borderRadius}px;
  --blue-shadow: ${shadowOffset > 0 ? `${shadowOffset}px ${shadowOffset}px 0px ${shadowColor}` : 'none'};
  --blue-font-weight: ${fontWeight};
  --blue-letter-spacing: ${letterSpacing};
  --blue-text-transform: ${textTransform};
}`;
  };

  const copyCode = () => {
    let text = '';
    if (activeCodeTab === 'jsx') text = generateJsxCode();
    if (activeCodeTab === 'tailwind') text = generateTailwindCode();
    if (activeCodeTab === 'css') text = generateCssVariables();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isRealOrSimConnected = isConnected || isSimulatedConnected;
  const shadowValue = shadowOffset > 0 ? `${shadowOffset}px ${shadowOffset}px 0px ${shadowColor}` : 'none';

  const PRESETS: { id: ShapePreset; name: string; swatch: string; fg: string }[] = [
    { id: 'neo-brutalist', name: 'Brutalist blue', swatch: '#0052FF', fg: '#FFFFFF' },
    { id: 'snowmotion', name: 'SnowMotion', swatch: '#FFE600', fg: '#000000' },
    { id: 'neo-stark', name: 'Stark', swatch: '#FFFFFF', fg: '#0B0D12' },
    { id: 'cyber-neon', name: 'Neon', swatch: '#00F0FF', fg: '#0B0D12' },
    { id: 'modern-pill', name: 'Pill', swatch: '#0052FF', fg: '#FFFFFF' },
    { id: 'minimal-wire', name: 'Wireframe', swatch: 'transparent', fg: '#0B0D12' },
  ];

  const STAGES: { id: BackgroundStage; label: string }[] = [
    { id: 'paper', label: 'Paper' },
    { id: 'blueprint', label: 'Blueprint' },
    { id: 'dark', label: 'Dark' },
  ];

  const stageClass =
    stageBg === 'blueprint'
      ? 'bg-[#0a1a4a] text-white/50'
      : stageBg === 'paper'
        ? 'bg-paper text-ink-faint'
        : 'bg-ink text-white/40';

  const stageStyle: React.CSSProperties =
    stageBg === 'blueprint'
      ? {
          backgroundImage:
            'linear-gradient(rgba(143,176,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(143,176,255,0.18) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }
      : stageBg === 'paper'
        ? { backgroundImage: 'radial-gradient(rgba(11,13,18,0.16) 1px, transparent 1px)', backgroundSize: '14px 14px' }
        : {};

  const code = activeCodeTab === 'jsx' ? generateJsxCode() : activeCodeTab === 'tailwind' ? generateTailwindCode() : generateCssVariables();

  return (
    <section aria-label="Button studio" className="card overflow-hidden">
      {/* Presets bar */}
      <div className="flex flex-col gap-3 border-b-2 border-ink bg-paper px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span className="eyebrow">Start from a preset</span>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-ink bg-surface px-3 py-1.5 text-xs font-semibold shadow-hard-sm transition-transform hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5"
            >
              <span
                className="h-3.5 w-3.5 rounded-[3px] border-2 border-ink"
                style={{ backgroundColor: p.swatch }}
                aria-hidden="true"
              />
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* Left: stage + state + code */}
        <div className="flex flex-col gap-5 border-b-2 border-ink p-5 sm:p-6 lg:border-b-0 lg:border-r-2">
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow">Preview</span>
            <Segmented
              label="Preview background"
              options={STAGES.map((s) => ({ value: s.id, label: s.label }))}
              value={stageBg}
              onChange={setStageBg}
              size="sm"
            />
          </div>

          {/* Stage */}
          <div
            className={`relative flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-ink p-8 transition-colors ${stageClass}`}
            style={stageStyle}
          >
            {(['left-3 top-2', 'right-3 top-2', 'left-3 bottom-2', 'right-3 bottom-2'] as const).map((pos) => (
              <span key={pos} className={`absolute font-mono text-xs ${pos}`} aria-hidden="true">
                +
              </span>
            ))}

            <div className={`flex flex-col items-center gap-3 ${fullWidth ? 'w-full' : ''}`}>
              {!isRealOrSimConnected ? (
                <button
                  type="button"
                  style={buttonStyle}
                  className={`inline-flex cursor-pointer select-none items-center justify-center gap-2.5 ${sizeClasses} ${getHoverClass()} ${
                    fullWidth ? 'w-full' : ''
                  }`}
                  onClick={() => setIsModalOpen(true)}
                >
                  {isSimulatedLoading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      <span>Connecting…</span>
                    </>
                  ) : (
                    <>
                      {iconType !== 'none' && iconPosition === 'left' && renderIcon()}
                      <span>{label}</span>
                      {iconType !== 'none' && iconPosition === 'right' && renderIcon()}
                    </>
                  )}
                </button>
              ) : (
                <div className="flex flex-col items-center gap-2 sm:flex-row">
                  <button
                    type="button"
                    style={{ ...buttonStyle, backgroundColor: '#FFFFFF', color: '#0B0D12', borderColor: '#0B0D12' }}
                    className={`inline-flex cursor-pointer items-center gap-2.5 ${sizeClasses} ${getHoverClass()}`}
                    onClick={() => {
                      if (isConnected) disconnect();
                      setIsSimulatedConnected(false);
                    }}
                    title="Click to disconnect"
                  >
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full border border-ink bg-go" />
                    <span className="font-mono">{address ? `${address.slice(0, 4)}…${address.slice(-4)}` : 'CDKD…6QYN'}</span>
                    <span className="border border-ink bg-blue px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                      passkey
                    </span>
                  </button>
                  <span className="border-2 border-ink bg-surface px-3 py-2 font-mono text-xs font-bold text-ink">100.00 XLM</span>
                </div>
              )}
            </div>

            <p className="absolute bottom-3 font-mono text-[11px]">Click the button to open the real connect modal</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="eyebrow">Show state</span>
            <Segmented
              label="Simulated state"
              options={[
                { value: 'disconnected', label: 'Disconnected' },
                { value: 'loading', label: 'Loading' },
                { value: 'connected', label: 'Connected' },
              ]}
              value={isRealOrSimConnected ? 'connected' : isSimulatedLoading ? 'loading' : 'disconnected'}
              onChange={(v) => {
                setIsSimulatedLoading(v === 'loading');
                setIsSimulatedConnected(v === 'connected');
              }}
              size="sm"
            />
          </div>

          {/* Export */}
          <div className="overflow-hidden rounded-xl border-2 border-ink bg-code shadow-hard">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-2 py-2">
              <div role="tablist" aria-label="Export format" className="flex gap-1">
                {(
                  [
                    ['jsx', 'React'],
                    ['tailwind', 'Tailwind'],
                    ['css', 'CSS vars'],
                  ] as const
                ).map(([id, name]) => (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={activeCodeTab === id}
                    onClick={() => setActiveCodeTab(id)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      activeCodeTab === id ? 'bg-white text-ink' : 'text-code-muted hover:text-code-text'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] font-semibold text-code-muted transition-colors hover:bg-white/10 hover:text-code-text"
              >
                {copied ? <CheckIcon size={12} className="text-[#6ee7a8]" /> : <CopyIcon size={12} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="max-h-64 overflow-auto p-4 font-mono text-[12px] leading-[1.7] text-code-text">
              <code>{code}</code>
            </pre>
          </div>
        </div>

        {/* Right: controls */}
        <div className="divide-y-2 divide-ink">
          <Panel index="01" title="Shape" value={borderRadius === 9999 ? 'pill' : `${borderRadius}px`}>
            <Field label="Corner radius">
              <Segmented
                label="Corner radius"
                options={[0, 4, 8, 14, 9999].map((r) => ({ value: r, label: r === 9999 ? 'Pill' : `${r}` }))}
                value={borderRadius}
                onChange={setBorderRadius}
              />
            </Field>
            <Field label="Size">
              <Segmented
                label="Size"
                options={(['sm', 'md', 'lg', 'xl'] as const).map((v) => ({ value: v, label: v.toUpperCase() }))}
                value={size}
                onChange={setSize}
              />
            </Field>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
              <input
                type="checkbox"
                checked={fullWidth}
                onChange={(e) => setFullWidth(e.target.checked)}
                className="h-4 w-4 accent-[#0052FF]"
              />
              Full width
            </label>
          </Panel>

          <Panel index="02" title="Stroke & shadow" value={`${borderWidth}px / ${shadowOffset}px`}>
            <Field label="Border width">
              <Segmented
                label="Border width"
                options={[0, 1, 2, 3, 4].map((w) => ({ value: w, label: `${w}` }))}
                value={borderWidth}
                onChange={setBorderWidth}
              />
            </Field>
            <Field label="Hard shadow">
              <Segmented
                label="Hard shadow offset"
                options={[0, 2, 4, 6, 8].map((v) => ({ value: v, label: v === 0 ? 'None' : `${v}` }))}
                value={shadowOffset}
                onChange={setShadowOffset}
              />
            </Field>
            <Field label="Shadow color" inline>
              <Swatches
                label="Shadow color"
                colors={['#000000', '#0052FF', '#00F0FF', '#FFFFFF']}
                value={shadowColor}
                onChange={setShadowColor}
              />
            </Field>
          </Panel>

          <Panel index="03" title="Color" value={bgColor}>
            <Field label="Fill">
              <Swatches
                label="Fill color"
                colors={['#0052FF', '#00F0FF', '#FFFFFF', '#0A0A0A', '#FFE600', '#10B981', '#EF4444']}
                value={bgColor}
                onChange={(hex) => {
                  setBgColor(hex);
                  setTextColor(['#FFFFFF', '#00F0FF', '#FFE600'].includes(hex) ? '#000000' : '#FFFFFF');
                }}
              />
            </Field>
            <Field label="Text" inline>
              <Swatches label="Text color" colors={['#FFFFFF', '#000000', '#0052FF', '#00F0FF']} value={textColor} onChange={setTextColor} />
            </Field>
            <Field label="Hover">
              <Segmented
                label="Hover effect"
                options={(['press', 'lift', 'invert', 'none'] as const).map((h) => ({ value: h, label: h[0]!.toUpperCase() + h.slice(1) }))}
                value={hoverEffect}
                onChange={setHoverEffect}
              />
            </Field>
          </Panel>

          <Panel index="04" title="Type & icon" value={textTransform}>
            <Field label="Label" htmlFor="studio-label">
              <input
                id="studio-label"
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full rounded-lg border-2 border-ink bg-surface px-3 py-2 font-mono text-sm text-ink shadow-hard-sm outline-none focus:border-blue"
                placeholder="Connect"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Case">
                <Segmented
                  label="Letter case"
                  options={[
                    { value: 'lowercase' as const, label: 'aa' },
                    { value: 'capitalize' as const, label: 'Aa' },
                    { value: 'uppercase' as const, label: 'AA' },
                  ]}
                  value={textTransform}
                  onChange={setTextTransform}
                />
              </Field>
              <Field label="Weight">
                <Segmented
                  label="Font weight"
                  options={[600, 800, 900].map((w) => ({ value: w, label: `${w}` }))}
                  value={fontWeight}
                  onChange={setFontWeight}
                />
              </Field>
            </div>
            <Field label="Icon">
              <Segmented
                label="Icon"
                options={(
                  [
                    ['square', <SquareIcon key="s" size={14} />],
                    ['passkey', <KeyIcon key="k" size={14} />],
                    ['lightning', <ZapIcon key="z" size={14} />],
                    ['rocket', <RocketIcon key="r" size={14} />],
                    ['terminal', <TerminalIcon key="t" size={14} />],
                    ['none', <BanIcon key="n" size={14} />],
                  ] as const
                ).map(([value, icon]) => ({ value, label: icon, title: value }))}
                value={iconType}
                onChange={setIconType}
              />
            </Field>
          </Panel>
        </div>
      </div>

      {/* The real modal, themed like the button */}
      <BlueConnectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Connect to blue"
        theme={{
          accentColor: bgColor,
          accentColorForeground: textColor,
          borderColor: borderColor,
          borderRadius: borderRadius,
          boxShadow: shadowValue,
        }}
      />
    </section>
  );
}

function Panel({
  index,
  title,
  value,
  children,
}: {
  index: string;
  title: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4 p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline justify-between gap-3" aria-hidden="true">
        <span className="font-display text-lg font-bold">
          <span className="mr-2 font-mono text-xs font-semibold text-ink-faint">{index}</span>
          {title}
        </span>
        <span className="font-mono text-xs font-semibold text-blue">{value}</span>
      </div>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  htmlFor,
  inline = false,
  children,
}: {
  label: string;
  htmlFor?: string;
  inline?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={inline ? 'flex items-center justify-between gap-3' : 'space-y-2'}>
      <label htmlFor={htmlFor} className="eyebrow block">
        {label}
      </label>
      {children}
    </div>
  );
}

function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  size = 'md',
}: {
  label: string;
  options: { value: T; label: React.ReactNode; title?: string }[];
  value: T;
  onChange: (v: T) => void;
  size?: 'sm' | 'md';
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex max-w-full flex-wrap overflow-hidden rounded-lg border-2 border-ink bg-surface"
    >
      {options.map((o, i) => {
        const active = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            title={o.title}
            aria-label={o.title}
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`flex items-center justify-center font-mono font-semibold transition-colors ${
              size === 'sm' ? 'min-w-[2.25rem] px-2.5 py-1 text-[11px]' : 'min-w-[2.75rem] px-3 py-1.5 text-xs'
            } ${i ? 'border-l-2 border-ink' : ''} ${active ? 'bg-ink text-paper' : 'text-ink-soft hover:bg-paper hover:text-ink'}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Swatches({
  label,
  colors,
  value,
  onChange,
}: {
  label: string;
  colors: string[];
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {colors.map((hex) => {
        const active = hex === value;
        return (
          <button
            key={hex}
            type="button"
            aria-label={hex}
            aria-pressed={active}
            title={hex}
            onClick={() => onChange(hex)}
            style={{ backgroundColor: hex }}
            className={`h-7 w-7 rounded-md border-2 border-ink transition-transform ${
              active ? '-translate-x-px -translate-y-px shadow-hard-sm ring-2 ring-blue ring-offset-2 ring-offset-surface' : 'hover:-translate-y-px'
            }`}
          />
        );
      })}
    </div>
  );
}
