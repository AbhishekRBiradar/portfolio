import { useState } from 'react';
import { Disc3, Cpu, Network, ScanFace, ShieldAlert, Truck } from 'lucide-react';
import type { ProjectCaseStudy } from '../../types/portfolio';

interface ProjectVisualProps {
  project: ProjectCaseStudy;
  isHovered?: boolean;
  forceAlternate?: boolean;
}

export function ProjectVisual({
  project,
  isHovered = false,
  forceAlternate = false,
}: ProjectVisualProps) {
  const [archImageError, setArchImageError] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const showAlt = forceAlternate || isHovered;

  return (
    <div className="relative h-full w-full overflow-hidden border border-[#242424] bg-[#0A0A0A]">
      {/* Subtle 1px inner engineering corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 z-30 h-2.5 w-2.5 border-l border-t border-[#FFFE00]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 z-30 h-2.5 w-2.5 border-b border-r border-[#FFFE00]/60"
      />

      {/* Primary Layer */}
      <div
        className={`h-full w-full p-5 sm:p-6 transition-all duration-500 ease-out ${
          showAlt ? 'scale-[1.03] opacity-20 blur-[1px]' : 'scale-100 opacity-100'
        }`}
      >
        {renderPrimaryVisual(project, logoError, () => setLogoError(true))}
      </div>

      {/* Alternate Displacement / Reveal Layer */}
      <div
        className={`absolute inset-0 z-20 flex flex-col justify-between bg-[#0D0D0D]/95 p-5 sm:p-6 transition-all duration-500 ease-out ${
          showAlt
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        style={{
          clipPath: showAlt ? 'inset(0% 0% 0% 0%)' : 'inset(8% 0% 0% 0%)',
        }}
      >
        {renderAlternateVisual(project, archImageError, () => setArchImageError(true))}
      </div>
    </div>
  );
}

function renderPrimaryVisual(
  project: ProjectCaseStudy,
  logoError: boolean,
  onLogoError: () => void
) {
  switch (project.visualKind) {
    case 'merchantops':
      return (
        <div className="flex h-full min-h-[260px] flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#242424] pb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-[#FFFE00]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A09A]">
                {project.visualNotes.primaryLabel}
              </span>
            </div>
            <span className="border border-[#242424] bg-[#161616] px-2 py-0.5 font-mono text-[10px] text-[#FFFE00]">
              XGBOOST + SHAP
            </span>
          </div>

          <div className="my-5 grid grid-cols-12 gap-3">
            <div className="col-span-7 border border-[#242424] bg-[#101010] p-3.5">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-[#707070]">
                <span>RISK SIGNAL PROFILE</span>
                <span className="text-[#F2F2ED]">EXPLAINABLE TRACE</span>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: 'Payment Verification Drift', width: '78%', accent: true },
                  { label: 'COD / Return Exposure', width: '64%', accent: false },
                  { label: 'Velocity Anomaly Flag', width: '48%', accent: false },
                  { label: 'Policy Guardrail Check', width: '92%', accent: true },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-1 flex justify-between font-mono text-[10px] text-[#A0A09A]">
                      <span>{bar.label}</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#000000]">
                      <div
                        className={`h-full ${bar.accent ? 'bg-[#FFFE00]' : 'bg-[#707070]'}`}
                        style={{ width: bar.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between border border-[#242424] bg-[#101010] p-3.5 font-mono">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#707070]">
                AGENT PIPELINE
              </span>
              <div className="my-2 space-y-1.5 text-[11px]">
                <div className="border-l-2 border-[#FFFE00] pl-2 text-[#F2F2ED]">Revenue</div>
                <div className="border-l-2 border-[#2E2E2E] pl-2 text-[#A0A09A]">Risk</div>
                <div className="border-l-2 border-[#2E2E2E] pl-2 text-[#A0A09A]">Simulation</div>
                <div className="border-l-2 border-[#FFFE00] pl-2 text-[#F2F2ED]">Guardrails</div>
              </div>
              <span className="text-[10px] text-[#707070]">POSTGRESQL AUDIT</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#242424] pt-3 font-mono text-[10px] text-[#707070]">
            <span>FASTAPI · STREAMLIT CONSOLE</span>
            <span className="text-[#A0A09A]">HOVER TO INSPECT SHAP &amp; FLOW</span>
          </div>
        </div>
      );

    case 'smartattend':
      return (
        <div className="flex h-full min-h-[260px] flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#242424] pb-3">
            <div className="flex items-center gap-2">
              <ScanFace className="h-4 w-4 text-[#FFFE00]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A09A]">
                {project.visualNotes.primaryLabel}
              </span>
            </div>
            <span className="border border-[#242424] bg-[#161616] px-2 py-0.5 font-mono text-[10px] text-[#FFFE00]">
              512-D · FAISS
            </span>
          </div>

          <div className="my-5 grid grid-cols-12 gap-3">
            <div className="col-span-6 relative flex min-h-[148px] items-center justify-center border border-[#242424] bg-[#101010] p-4">
              {/* Facial alignment reticle */}
              <div className="relative h-24 w-24 border border-[#2E2E2E]">
                <span className="absolute -left-1 -top-1 h-3 w-3 border-l-2 border-t-2 border-[#FFFE00]" />
                <span className="absolute -right-1 -top-1 h-3 w-3 border-r-2 border-t-2 border-[#FFFE00]" />
                <span className="absolute -bottom-1 -left-1 h-3 w-3 border-b-2 border-l-2 border-[#FFFE00]" />
                <span className="absolute -bottom-1 -right-1 h-3 w-3 border-b-2 border-r-2 border-[#FFFE00]" />
                <div className="flex h-full flex-col items-center justify-center gap-1 font-mono text-[10px]">
                  <span className="text-[#FFFE00]">SCRFD</span>
                  <span className="text-[#707070]">INSIGHTFACE</span>
                </div>
              </div>
              <span className="absolute bottom-2 left-3 font-mono text-[9px] text-[#707070]">
                QUALITY + LIVENESS GATE
              </span>
            </div>

            <div className="col-span-6 flex flex-col justify-between border border-[#242424] bg-[#101010] p-3.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#707070]">
                VECTOR EMBEDDING SIGNATURE
              </span>
              <div className="my-3 flex h-16 items-end gap-1">
                {[38, 72, 54, 92, 44, 81, 66, 95, 35, 76, 58, 86, 49, 71].map((h, idx) => (
                  <span
                    key={idx}
                    className={`flex-1 ${idx % 4 === 1 ? 'bg-[#FFFE00]' : 'bg-[#2E2E2E]'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-between font-mono text-[10px] text-[#A0A09A]">
                <span>FAISS L2 INDEX</span>
                <span className="text-[#FFFE00]">FIRESTORE SYNC</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#242424] pt-3 font-mono text-[10px] text-[#707070]">
            <span>STUDENT · TEACHER · ADMIN PORTALS</span>
            <span className="text-[#A0A09A]">HOVER FOR ARCHITECTURE</span>
          </div>
        </div>
      );

    case 'sunzara':
      return (
        <div className="flex h-full min-h-[260px] flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#242424] pb-3">
            <div className="flex items-center gap-2">
              <Disc3 className="h-4 w-4 text-[#FFFE00]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A09A]">
                SUNZARA (सुन ज़रा) · ANDROID
              </span>
            </div>
            <span className="border border-[#242424] bg-[#161616] px-2 py-0.5 font-mono text-[10px] text-[#FFFE00]">
              OFFLINE-FIRST
            </span>
          </div>

          <div className="my-5 flex items-center justify-center">
            <div className="w-full max-w-[340px] border border-[#2E2E2E] bg-[#101010] p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-[#242424] bg-[#161616]">
                  {project.logoUrl && !logoError ? (
                    <img
                      src={project.logoUrl}
                      alt="SunZara application icon"
                      onError={onLogoError}
                      className="h-12 w-12 object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <Disc3 className="h-7 w-7 text-[#FFFE00]" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFFE00]">
                    NOW PLAYING · MEDIASTORE
                  </p>
                  <p className="mt-1 truncate font-display text-base font-semibold text-[#F2F2ED]">
                    Local Device Library
                  </p>
                  <p className="truncate font-mono text-[10px] text-[#707070]">
                    Drift SQLite · just_audio · .LRC Sync
                  </p>
                </div>
              </div>

              {/* Minimal playback scrub bar & equalizer waveform */}
              <div className="mt-4">
                <div className="flex h-7 items-end gap-1">
                  {[24, 52, 78, 42, 88, 63, 95, 50, 74, 36, 84, 58, 40, 68, 88, 46].map(
                    (val, idx) => (
                      <span
                        key={idx}
                        className={`flex-1 ${idx < 9 ? 'bg-[#FFFE00]' : 'bg-[#242424]'}`}
                        style={{ height: `${val}%` }}
                      />
                    )
                  )}
                </div>
                <div className="mt-2 h-[2px] w-full bg-[#242424]">
                  <div className="h-full w-[58%] bg-[#FFFE00]" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#242424] pt-3 font-mono text-[10px] text-[#707070]">
            <span>FLUTTER · RIVERPOD · KOTLIN AUDIOEFFECT</span>
            <span className="text-[#A0A09A]">HOVER FOR NATIVE CHANNELS</span>
          </div>
        </div>
      );

    case 'swarmmesh':
      return (
        <div className="flex h-full min-h-[260px] flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#242424] pb-3">
            <div className="flex items-center gap-2">
              <Network className="h-4 w-4 text-[#FFFE00]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A09A]">
                {project.visualNotes.primaryLabel}
              </span>
            </div>
            <span className="border border-[#242424] bg-[#161616] px-2 py-0.5 font-mono text-[10px] text-[#FFFE00]">
              NO CLOUD BACKEND
            </span>
          </div>

          <div className="my-4 border border-[#242424] bg-[#101010] p-4">
            <svg
              viewBox="0 0 380 150"
              className="h-36 w-full"
              role="img"
              aria-label="SwarmMesh local Leader and Worker peer topology diagram"
            >
              {/* Connection lines */}
              <line x1="88" y1="75" x2="225" y2="30" stroke="#2E2E2E" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="88" y1="75" x2="255" y2="75" stroke="#FFFE00" strokeOpacity="0.65" strokeWidth="1.5" />
              <line x1="88" y1="75" x2="225" y2="120" stroke="#2E2E2E" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Leader Node */}
              <rect x="16" y="49" width="84" height="52" fill="#161616" stroke="#FFFE00" strokeWidth="1.2" />
              <text x="58" y="72" textAnchor="middle" fill="#FFFE00" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                LEADER
              </text>
              <text x="58" y="88" textAnchor="middle" fill="#A0A09A" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                NSD HOST
              </text>

              {/* Worker Nodes */}
              {[
                { x: 225, y: 12, label: 'WORKER 01', sub: 'WEBSOCKET' },
                { x: 255, y: 57, label: 'WORKER 02', sub: 'SMI1 BINARY' },
                { x: 225, y: 102, label: 'WORKER 03', sub: 'LOCAL RETRY' },
              ].map((node) => (
                <g key={node.label}>
                  <rect x={node.x} y={node.y} width="108" height="36" fill="#161616" stroke="#2E2E2E" strokeWidth="1" />
                  <text
                    x={node.x + 54}
                    y={node.y + 15}
                    textAnchor="middle"
                    fill="#F2F2ED"
                    fontSize="9"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 54}
                    y={node.y + 28}
                    textAnchor="middle"
                    fill="#707070"
                    fontSize="7.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {node.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#242424] pt-3 font-mono text-[10px] text-[#707070]">
            <span>FLUTTER · DART · NSD/mDNS · WEBSOCKETS</span>
            <span className="text-[#A0A09A]">HOVER FOR BINARY PROTOCOL</span>
          </div>
        </div>
      );

    case 'logicommerce':
      return (
        <div className="flex h-full min-h-[260px] flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#242424] pb-3">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#FFFE00]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A09A]">
                {project.visualNotes.primaryLabel}
              </span>
            </div>
            <span className="border border-[#242424] bg-[#161616] px-2 py-0.5 font-mono text-[10px] text-[#FFFE00]">
              CONSOLIDATION
            </span>
          </div>

          <div className="my-4 grid grid-cols-12 gap-3">
            <div className="col-span-7 border border-[#242424] bg-[#101010] p-3.5">
              <span className="font-mono text-[10px] text-[#707070]">WAREHOUSE ROUTE EXAMPLE</span>
              <div className="mt-3 flex items-center justify-between font-mono text-xs">
                <span className="border border-[#2E2E2E] bg-[#161616] px-2.5 py-1 text-[#F2F2ED]">
                  WH01
                </span>
                <span className="h-px flex-1 bg-[#FFFE00]/60 mx-2" />
                <span className="border border-[#FFFE00]/70 bg-[#161616] px-2.5 py-1 text-[#FFFE00]">
                  WH02
                </span>
                <span className="h-px flex-1 bg-[#2E2E2E] mx-2" />
                <span className="border border-[#2E2E2E] bg-[#161616] px-2.5 py-1 text-[#F2F2ED]">
                  WH01
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
                <span className="border border-[#242424] px-2 py-0.5 text-[#F2F2ED]">ON_TIME</span>
                <span className="border border-[#FFFE00]/50 px-2 py-0.5 text-[#FFFE00]">
                  CONSOLIDATE
                </span>
                <span className="border border-[#242424] px-2 py-0.5 text-[#707070]">
                  DEADLINE SAFE
                </span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between border border-[#242424] bg-[#101010] p-3.5 font-mono">
              <span className="text-[10px] text-[#707070]">DUAL CONSTRAINTS</span>
              <div className="space-y-2 my-2">
                <div>
                  <div className="text-[10px] text-[#A0A09A]">Weight Payload (kg)</div>
                  <div className="mt-1 h-1.5 bg-[#000000]">
                    <div className="h-full w-[82%] bg-[#FFFE00]" />
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#A0A09A]">Cubic Volume (m³)</div>
                  <div className="mt-1 h-1.5 bg-[#000000]">
                    <div className="h-full w-[76%] bg-[#F2F2ED]" />
                  </div>
                </div>
              </div>
              <span className="text-[10px] text-[#707070]">FUEL = DIST / EFF</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#242424] pt-3 font-mono text-[10px] text-[#707070]">
            <span>PYTHON · PANDAS · OR-TOOLS · STREAMLIT</span>
            <span className="text-[#A0A09A]">HOVER FOR SYSTEM DIAGRAM</span>
          </div>
        </div>
      );
  }
}

function renderAlternateVisual(
  project: ProjectCaseStudy,
  archImageError: boolean,
  onArchImageError: () => void
) {
  return (
    <>
      <div className="flex items-center justify-between border-b border-[#242424] pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-3.5 w-3.5 text-[#FFFE00]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFFE00]">
            {project.visualNotes.secondaryLabel}
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#707070]">REPO BLUEPRINT</span>
      </div>

      {project.architectureImageUrl && !archImageError ? (
        <div className="my-3 flex flex-1 items-center justify-center overflow-hidden border border-[#242424] bg-[#101010] p-2">
          <img
            src={project.architectureImageUrl}
            alt={project.architectureImageAlt ?? `${project.title} architecture`}
            onError={onArchImageError}
            className="max-h-[190px] w-full object-contain"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="my-3 grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2">
          {project.architectureLayers.map((layer) => (
            <div
              key={layer.step}
              className="flex flex-col justify-between border border-[#242424] bg-[#161616] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#FFFE00]">{layer.step}</span>
                <span className="h-1 w-1 bg-[#FFFE00]" />
              </div>
              <div className="mt-2">
                <p className="font-display text-xs font-semibold uppercase tracking-wide text-[#F2F2ED]">
                  {layer.title}
                </p>
                <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-snug text-[#A0A09A]">
                  {layer.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 border-t border-[#242424] pt-3">
        {project.visualNotes.specs.map((spec) => (
          <div key={spec.label} className="min-w-0">
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#707070]">
              {spec.label}
            </span>
            <span className="mt-0.5 block truncate font-mono text-[10px] text-[#F2F2ED]">
              {spec.value}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
