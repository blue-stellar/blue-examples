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

type ShapePreset = 'neo-brutalist' | 'neo-stark' | 'cyber-neon' | 'modern-pill' | 'minimal-wire';
type BackgroundStage = 'blueprint' | 'paper' | 'dark';
type HoverEffect = 'press' | 'lift' | 'invert' | 'none';
type IconType = 'square' | 'passkey' | 'lightning' | 'rocket' | 'terminal' | 'none';

export function ButtonCustomizer() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  // Customization States
  const [label, setLabel] = useState('connect with passkey');
  const [borderRadius, setBorderRadius] = useState<number>(0);
  const [borderWidth, setBorderWidth] = useState<number>(3);
  const [borderColor, setBorderColor] = useState<string>('#000000');
  const [shadowOffset, setShadowOffset] = useState<number>(4);
  const [shadowColor, setShadowColor] = useState<string>('#000000');
  const [bgColor, setBgColor] = useState<string>('#0052FF');
  const [textColor, setTextColor] = useState<string>('#FFFFFF');
  const [fontWeight, setFontWeight] = useState<number>(800);
  const [textTransform, setTextTransform] = useState<'lowercase' | 'uppercase' | 'capitalize'>('lowercase');
  const [letterSpacing, setLetterSpacing] = useState<string>('-0.02em');
  const [size, setSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('lg');
  const [fullWidth, setFullWidth] = useState<boolean>(false);
  const [hoverEffect, setHoverEffect] = useState<HoverEffect>('press');
  const [iconType, setIconType] = useState<IconType>('square');
  const [iconPosition, setIconPosition] = useState<'left' | 'right'>('left');
  const [showNetworkBadge, setShowNetworkBadge] = useState<boolean>(true);
  const [stageBg, setStageBg] = useState<BackgroundStage>('blueprint');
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
        setTextTransform('lowercase');
        setHoverEffect('press');
        setIconType('square');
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
        setTextTransform('lowercase');
        setHoverEffect('lift');
        setIconType('lightning');
        break;
      case 'modern-pill':
        setBorderRadius(9999);
        setBorderWidth(1);
        setBorderColor('rgba(255,255,255,0.15)');
        setShadowOffset(0);
        setShadowColor('#000000');
        setBgColor('#0052FF');
        setTextColor('#FFFFFF');
        setFontWeight(600);
        setTextTransform('capitalize');
        setHoverEffect('none');
        setIconType('passkey');
        break;
      case 'minimal-wire':
        setBorderRadius(0);
        setBorderWidth(2);
        setBorderColor('#FFFFFF');
        setShadowOffset(0);
        setShadowColor('#000000');
        setBgColor('transparent');
        setTextColor('#FFFFFF');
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
        return 'transition-colors hover:bg-white hover:text-black hover:border-black';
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
    color: '${textColor}',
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
  --blue-text: ${textColor};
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

  return (
    <section className="mt-14 rounded-2xl border-2 border-black bg-slate-900/90 shadow-[6px_6px_0px_#000000] p-5 sm:p-8 backdrop-blur-sm">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b-2 border-black">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <BlueLogo size={18} shadowOffset={2} />
            <span className="font-mono text-xs uppercase font-black tracking-widest text-[#0052FF] bg-[#0052FF]/10 border border-[#0052FF]/30 px-2.5 py-0.5 rounded-full">
              Live Preview &amp; Customizer
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
            Button Studio
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Design, test, and export your connect button with full neo-brutalist geometry, hard drop shadows, custom palettes, and interactive states.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-slate-300 uppercase font-bold mr-1">
            Presets:
          </span>
          <button
            onClick={() => applyPreset('neo-brutalist')}
            className="text-xs px-2.5 py-1 font-mono font-bold uppercase rounded-lg bg-[#0052FF] text-white border-2 border-black shadow-[2px_2px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition"
          >
            Brutalist Blue
          </button>
          <button
            onClick={() => applyPreset('neo-stark')}
            className="text-xs px-2.5 py-1 font-mono font-bold uppercase rounded-lg bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition"
          >
            Stark Mono
          </button>
          <button
            onClick={() => applyPreset('cyber-neon')}
            className="text-xs px-2.5 py-1 font-mono font-bold uppercase rounded-lg bg-[#00F0FF] text-black border-2 border-black shadow-[2px_2px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 transition"
          >
            Cyber Neon
          </button>
          <button
            onClick={() => applyPreset('modern-pill')}
            className="text-xs px-3 py-1 font-mono font-medium rounded-full bg-slate-800 text-slate-200 border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-slate-700 transition"
          >
            Pill
          </button>
          <button
            onClick={() => applyPreset('minimal-wire')}
            className="text-xs px-2.5 py-1 font-mono font-bold uppercase rounded-lg bg-transparent text-white border-2 border-white hover:bg-white hover:text-black transition"
          >
            Wireframe
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        {/* Left: Interactive Stage (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-slate-300">
              Interactive Canvas
            </span>
            <div className="flex items-center gap-1 bg-black/60 p-1 rounded-lg border-2 border-black">
              <button
                onClick={() => setStageBg('blueprint')}
                className={`text-[10px] font-mono px-2 py-0.5 font-bold uppercase rounded transition ${
                  stageBg === 'blueprint' ? 'bg-[#0052FF] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Blueprint
              </button>
              <button
                onClick={() => setStageBg('paper')}
                className={`text-[10px] font-mono px-2 py-0.5 font-bold uppercase rounded transition ${
                  stageBg === 'paper' ? 'bg-[#0052FF] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Paper
              </button>
              <button
                onClick={() => setStageBg('dark')}
                className={`text-[10px] font-mono px-2 py-0.5 font-bold uppercase rounded transition ${
                  stageBg === 'dark' ? 'bg-[#0052FF] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Stage Box */}
          <div
            className={`relative min-h-[300px] rounded-xl border-2 border-black flex flex-col items-center justify-center p-6 sm:p-8 transition-colors ${
              stageBg === 'blueprint'
                ? 'bg-[#060e22] bg-[radial-gradient(#1e3a8a_1px,transparent_1px)] [background-size:16px_16px]'
                : stageBg === 'paper'
                ? 'bg-[#F4F4F0]'
                : 'bg-[#0A0A0A]'
            }`}
          >
            {/* Corner Crosshairs */}
            <span className="absolute top-2 left-2 font-mono text-xs text-slate-500 font-black">+</span>
            <span className="absolute top-2 right-2 font-mono text-xs text-slate-500 font-black">+</span>
            <span className="absolute bottom-2 left-2 font-mono text-xs text-slate-500 font-black">+</span>
            <span className="absolute bottom-2 right-2 font-mono text-xs text-slate-500 font-black">+</span>

            {/* The Live Custom Button */}
            <div className={`flex flex-col items-center gap-3 ${fullWidth ? 'w-full' : ''}`}>
              {!isRealOrSimConnected ? (
                <button
                  type="button"
                  style={buttonStyle}
                  className={`cursor-pointer inline-flex items-center justify-center gap-2.5 select-none ${sizeClasses} ${getHoverClass()} ${
                    fullWidth ? 'w-full' : ''
                  }`}
                  onClick={() => setIsModalOpen(true)}
                >
                  {isSimulatedLoading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-current border-t-transparent animate-spin rounded-full" />
                      <span>connecting...</span>
                    </>
                  ) : (
                    <>
                      {iconType !== 'none' && iconPosition === 'left' && renderIcon()}
                      <span>{label}</span>
                      {iconType !== 'none' && iconPosition === 'right' && renderIcon()}
                      {showNetworkBadge && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-black/30 border border-current/20 font-mono font-bold tracking-wider uppercase ml-1">
                          testnet
                        </span>
                      )}
                    </>
                  )}
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <button
                    type="button"
                    style={{
                      ...buttonStyle,
                      backgroundColor: stageBg === 'paper' ? '#FFFFFF' : '#0F172A',
                      color: stageBg === 'paper' ? '#000000' : '#FFFFFF',
                      borderColor: '#000000',
                    }}
                    className={`cursor-pointer inline-flex items-center gap-2.5 ${sizeClasses} ${getHoverClass()}`}
                    onClick={() => {
                      if (isConnected) disconnect();
                      setIsSimulatedConnected(false);
                    }}
                    title="Click to disconnect"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border border-black" />
                    <span className="font-mono">
                      {address ? `${address.slice(0, 4)}...${address.slice(-4)}` : 'G...34KV'}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-[#0052FF] text-white font-mono font-bold uppercase border border-black">
                      passkey
                    </span>
                  </button>
                  <span className="text-xs font-mono font-bold px-3 py-2 bg-black text-emerald-400 border-2 border-black">
                    100.00 XLM
                  </span>
                </div>
              )}

              <p className="text-[11px] font-mono text-slate-500 mt-2">
                Click button to trigger modal or test click action.
              </p>
            </div>
          </div>

          {/* Simulation Controls */}
          <div className="p-4 bg-slate-950/80 rounded-xl border-2 border-black flex flex-wrap items-center justify-between gap-3 text-xs shadow-[3px_3px_0px_#000]">
            <span className="font-mono text-slate-300 font-bold uppercase">Simulate State:</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsSimulatedLoading(false);
                  setIsSimulatedConnected(false);
                }}
                className={`px-2.5 py-1 font-mono uppercase font-bold rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] transition ${
                  !isRealOrSimConnected && !isSimulatedLoading
                    ? 'bg-slate-700 text-white'
                    : 'bg-slate-900 text-slate-300 hover:text-white'
                }`}
              >
                Disconnected
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSimulatedLoading(!isSimulatedLoading);
                  setIsSimulatedConnected(false);
                }}
                className={`px-2.5 py-1 font-mono uppercase font-bold rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] transition ${
                  isSimulatedLoading
                    ? 'bg-amber-400 text-black'
                    : 'bg-slate-900 text-slate-300 hover:text-white'
                }`}
              >
                Loading
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSimulatedConnected(true);
                  setIsSimulatedLoading(false);
                }}
                className={`px-2.5 py-1 font-mono uppercase font-bold rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] transition ${
                  isRealOrSimConnected
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 text-slate-300 hover:text-white'
                }`}
              >
                Connected
              </button>
            </div>
          </div>
        </div>

        {/* Right: Customization Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Controls Tabs / Groups */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Group 1: Geometry & Size */}
            <div className="p-4 bg-slate-950/80 rounded-xl border-2 border-black space-y-4 shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xs font-bold uppercase text-white flex items-center justify-between border-b-2 border-black/40 pb-2">
                <span>01. Geometry &amp; Radius</span>
                <span className="text-[#0052FF] font-black">{borderRadius}px</span>
              </div>

              {/* Radius Options */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Border Radius
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {[0, 4, 8, 14, 9999].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setBorderRadius(r)}
                      className={`py-1.5 font-mono text-xs font-bold rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_#000] transition ${
                        borderRadius === r
                          ? 'bg-[#0052FF] text-white'
                          : 'bg-slate-900 text-slate-300 hover:text-white hover:border-slate-600'
                      }`}
                    >
                      {r === 0 ? '0px' : r === 9999 ? 'Pill' : `${r}px`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Button Scale
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`py-1.5 font-mono text-xs font-bold uppercase rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_#000] transition ${
                        size === s
                          ? 'bg-[#0052FF] text-white'
                          : 'bg-slate-900 text-slate-300 hover:text-white hover:border-slate-600'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Width Toggle */}
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={fullWidth}
                  onChange={(e) => setFullWidth(e.target.checked)}
                  className="rounded-md w-4 h-4 text-[#0052FF] bg-slate-900 border-2 border-black"
                />
                <span className="text-xs font-mono font-bold text-slate-200">Full Width Container</span>
              </label>
            </div>

            {/* Group 2: Borders & Neo-Brutalist Shadow */}
            <div className="p-4 bg-slate-950/80 rounded-xl border-2 border-black space-y-4 shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xs font-bold uppercase text-white flex items-center justify-between border-b-2 border-black/40 pb-2">
                <span>02. Border &amp; Shadow</span>
                <span className="text-[#0052FF] font-black">
                  {borderWidth}px / {shadowOffset}px
                </span>
              </div>

              {/* Border Width */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Border Thickness
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {[0, 1, 2, 3, 4].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setBorderWidth(w)}
                      className={`py-1.5 font-mono text-xs font-bold rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_#000] transition ${
                        borderWidth === w
                          ? 'bg-[#0052FF] text-white'
                          : 'bg-slate-900 text-slate-300 hover:text-white hover:border-slate-600'
                      }`}
                    >
                      {w}px
                    </button>
                  ))}
                </div>
              </div>

              {/* Hard Shadow Offset */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Brutalist Hard Shadow
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {[0, 2, 4, 6, 8].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShadowOffset(s)}
                      className={`py-1.5 font-mono text-xs font-bold rounded-lg border-2 border-black shadow-[1.5px_1.5px_0px_#000] transition ${
                        shadowOffset === s
                          ? 'bg-[#0052FF] text-white'
                          : 'bg-slate-900 text-slate-300 hover:text-white hover:border-slate-600'
                      }`}
                    >
                      {s === 0 ? 'None' : `${s}px`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shadow Color */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-mono text-slate-300 uppercase font-bold">Shadow Color</span>
                <div className="flex items-center gap-1.5">
                  {['#000000', '#0052FF', '#00F0FF', '#FFFFFF'].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setShadowColor(color)}
                      style={{ backgroundColor: color }}
                      className={`w-6 h-6 rounded-md border-2 transition ${
                        shadowColor === color ? 'border-amber-400 scale-110 shadow-[2px_2px_0px_#000]' : 'border-black'
                      }`}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Group 3: Color Palette */}
            <div className="p-4 bg-slate-950/80 rounded-xl border-2 border-black space-y-4 shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xs font-bold uppercase text-white flex items-center justify-between border-b-2 border-black/40 pb-2">
                <span>03. Color Palette</span>
                <span className="font-mono text-[10px] text-slate-300 font-bold">{bgColor}</span>
              </div>

              {/* Background Swatches */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Background Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'blue', hex: '#0052FF' },
                    { name: 'cyan', hex: '#00F0FF' },
                    { name: 'white', hex: '#FFFFFF' },
                    { name: 'black', hex: '#0A0A0A' },
                    { name: 'yellow', hex: '#FFE600' },
                    { name: 'emerald', hex: '#10B981' },
                    { name: 'crimson', hex: '#EF4444' },
                  ].map((c) => (
                    <button
                      key={c.hex}
                      type="button"
                      onClick={() => {
                        setBgColor(c.hex);
                        if (c.hex === '#FFFFFF' || c.hex === '#00F0FF' || c.hex === '#FFE600') {
                          setTextColor('#000000');
                        } else {
                          setTextColor('#FFFFFF');
                        }
                      }}
                      style={{ backgroundColor: c.hex }}
                      className={`w-7 h-7 rounded-lg border-2 border-black transition ${
                        bgColor === c.hex ? 'scale-110 shadow-[2px_2px_0px_#000]' : 'opacity-85 hover:opacity-100'
                      }`}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Text Color */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-300 uppercase font-bold">Text Color</span>
                <div className="flex items-center gap-1.5">
                  {['#FFFFFF', '#000000', '#0052FF', '#00F0FF'].map((tc) => (
                    <button
                      key={tc}
                      type="button"
                      onClick={() => setTextColor(tc)}
                      style={{ backgroundColor: tc }}
                      className={`w-6 h-6 rounded-md border-2 border-black transition ${
                        textColor === tc ? 'scale-110 shadow-[2px_2px_0px_#000]' : 'opacity-80'
                      }`}
                      title={tc}
                    />
                  ))}
                </div>
              </div>

              {/* Hover Effect */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Hover Physics
                </label>
                <div className="grid grid-cols-4 gap-1">
                  {(['press', 'lift', 'invert', 'none'] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHoverEffect(h)}
                      className={`py-1 font-mono text-[11px] font-bold uppercase rounded-lg border-2 border-black transition ${
                        hoverEffect === h
                          ? 'bg-[#0052FF] text-white shadow-[1.5px_1.5px_0px_#000]'
                          : 'bg-slate-900 text-slate-300 hover:text-white'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Group 4: Typography & Content */}
            <div className="p-4 bg-slate-950/80 rounded-xl border-2 border-black space-y-4 shadow-[3px_3px_0px_#000]">
              <div className="font-mono text-xs font-bold uppercase text-white flex items-center justify-between border-b-2 border-black/40 pb-2">
                <span>04. Typography &amp; Label</span>
                <span className="text-[#0052FF] font-black">{textTransform}</span>
              </div>

              {/* Label Text Input */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Button Label
                </label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="w-full bg-slate-900 border-2 border-black rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#0052FF] shadow-[2px_2px_0px_#000]"
                  placeholder="Button label..."
                />
              </div>

              {/* Casing & Font Weight */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                    Casing
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {(['lowercase', 'uppercase', 'capitalize'] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setTextTransform(c)}
                        className={`py-1 font-mono text-[10px] font-bold rounded-lg border-2 border-black transition ${
                          textTransform === c
                            ? 'bg-[#0052FF] text-white shadow-[1.5px_1.5px_0px_#000]'
                            : 'bg-slate-900 text-slate-300'
                        }`}
                      >
                        {c === 'lowercase' ? 'aa' : c === 'uppercase' ? 'AA' : 'Aa'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                    Weight
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {[600, 800, 900].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setFontWeight(w)}
                        className={`py-1 font-mono text-[10px] font-bold rounded-lg border-2 border-black transition ${
                          fontWeight === w
                            ? 'bg-[#0052FF] text-white shadow-[1.5px_1.5px_0px_#000]'
                            : 'bg-slate-900 text-slate-300'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Icon Type Selection */}
              <div>
                <label className="text-[11px] font-mono text-slate-300 uppercase font-bold block mb-1.5">
                  Icon Element
                </label>
                <div className="grid grid-cols-6 gap-1">
                  {(['square', 'passkey', 'lightning', 'rocket', 'terminal', 'none'] as const).map((ic) => (
                    <button
                      key={ic}
                      type="button"
                      onClick={() => setIconType(ic)}
                      className={`py-2 flex items-center justify-center font-mono text-xs rounded-lg border-2 border-black transition ${
                        iconType === ic
                          ? 'bg-[#0052FF] text-white shadow-[1.5px_1.5px_0px_#000]'
                          : 'bg-slate-900 text-slate-300 hover:text-white'
                      }`}
                      title={ic}
                    >
                      {ic === 'square' && <SquareIcon size={14} />}
                      {ic === 'passkey' && <KeyIcon size={14} />}
                      {ic === 'lightning' && <ZapIcon size={14} />}
                      {ic === 'rocket' && <RocketIcon size={14} />}
                      {ic === 'terminal' && <TerminalIcon size={14} />}
                      {ic === 'none' && <BanIcon size={14} />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Export Code Box */}
          <div className="rounded-xl border-2 border-black bg-slate-950 shadow-[4px_4px_0px_#000000] overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 bg-black/40">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCodeTab('jsx')}
                  className={`text-xs font-mono font-bold uppercase px-3 py-1 transition ${
                    activeCodeTab === 'jsx'
                      ? 'bg-[#0052FF] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  React / JSX
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCodeTab('tailwind')}
                  className={`text-xs font-mono font-bold uppercase px-3 py-1 transition ${
                    activeCodeTab === 'tailwind'
                      ? 'bg-[#0052FF] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Tailwind CSS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCodeTab('css')}
                  className={`text-xs font-mono font-bold uppercase px-3 py-1 transition ${
                    activeCodeTab === 'css'
                      ? 'bg-[#0052FF] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  CSS Variables
                </button>
              </div>

              <button
                type="button"
                onClick={copyCode}
                className="text-xs font-mono font-bold uppercase px-3 py-1.5 bg-white text-black border border-black hover:bg-slate-200 transition inline-flex items-center gap-1.5 rounded-md"
              >
                {copied ? (
                  <>
                    <CheckIcon size={13} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon size={13} />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 text-xs font-mono text-blue-300 overflow-x-auto max-h-48 selection:bg-[#0052FF] selection:text-white">
              {activeCodeTab === 'jsx' && generateJsxCode()}
              {activeCodeTab === 'tailwind' && generateTailwindCode()}
              {activeCodeTab === 'css' && generateCssVariables()}
            </pre>
          </div>
        </div>
      </div>

      {/* Actual Live Blue Connect Modal Triggered From Studio */}
      <BlueConnectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Connect to blue"
        theme={{
          accentColor: bgColor,
          borderColor: borderColor,
          borderRadius: borderRadius,
          boxShadow: shadowOffset > 0 ? `${shadowOffset}px ${shadowOffset}px 0px ${shadowColor}` : 'none',
        }}
      />
    </section>
  );
}
