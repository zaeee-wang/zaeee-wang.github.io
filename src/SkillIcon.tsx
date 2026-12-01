import {
  siAndroid,
  siClaude,
  siDart,
  siDocker,
  siFastapi,
  siFlutter,
  siGithubactions,
  siGoogle,
  siGooglecloud,
  siGooglegemini,
  siHuggingface,
  siKotlin,
  siMediapipe,
  siModelcontextprotocol,
  siNaver,
  siNextdotjs,
  siNvidia,
  siOnnx,
  siOpenai,
  siPython,
  siPytorch,
  siScikitlearn,
  siSqlite,
  siTypescript,
  siUnity,
  type SimpleIcon,
} from 'simple-icons'

// Brand marks for the skill chips (Simple Icons, CC0). Concept chips (RAG, calibration...) and tools
// without an official mark (C#, vLLM, RDKit) stay text-only.
const ICONS: [RegExp, SimpleIcon][] = [
  [/^Python/, siPython],
  [/^TypeScript/, siTypescript],
  [/^Kotlin/, siKotlin],
  [/^Dart/, siDart],
  [/MCP/, siModelcontextprotocol],
  [/Google ADK/, siGoogle],
  [/^HyperCLOVA/, siNaver],
  [/^Claude/, siClaude],
  [/^Gemini/, siGooglegemini],
  [/^OpenAI/, siOpenai],
  [/^ONNX/, siOnnx],
  [/^NVIDIA/, siNvidia],
  [/^PyTorch/, siPytorch],
  [/^scikit-learn/, siScikitlearn],
  [/^Sentence-Transformers/, siHuggingface],
  [/^MediaPipe/, siMediapipe],
  [/^Unity/, siUnity],
  [/^FastAPI/, siFastapi],
  [/^Next\.js/, siNextdotjs],
  [/^Docker/, siDocker],
  [/^GitHub Actions/, siGithubactions],
  [/^GCP/, siGooglecloud],
  [/^SQLite/, siSqlite],
  [/^Android/, siAndroid],
  [/^Flutter/, siFlutter],
]

// near-black marks vanish on the dark theme and near-white ones on the light theme: those take the text colour
function tone(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return lum < 0.06 ? 'dark' : lum > 0.8 ? 'light' : undefined
}

export default function SkillIcon({ name }: { name: string }) {
  const icon = ICONS.find(([re]) => re.test(name))?.[1]
  if (!icon) return null
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="brand size-3.5 shrink-0"
      data-tone={tone(icon.hex)}
      style={{ ['--brand' as string]: `#${icon.hex}` }}
    >
      <path d={icon.path} />
    </svg>
  )
}
