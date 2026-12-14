<script setup lang="ts">
const props = withDefaults(defineProps<{
  words?: string[]
  /** 块与块的间距系数：实际间距 = gridSize * 0.5 */
  gridSize?: number
  /** 字号上限系数：最大字号 ≈ 10 + weightFactor * 5.5，长句还会自动收缩 */
  weightFactor?: number
  /** 单行短句竖排的概率 0~1 */
  rotateRatio?: number
  color?: string
}>(), {
  gridSize: 16,
  weightFactor: 7,
  rotateRatio: 0.5,
  color: '#64748b',
  words: () => [
    '一个👏错👏都👏不能犯👏',
    '114 种 514 个方法可以找到恁所需滴灵长类生物行为视频而您在本群和网络邻居泛泛之谈实在是令人笑掉大牙',
    '贵人可以前往某倒数字母 video 网站搜索睾丸塞入类 tag 获取高雅视频释放恁滴欲望而不是空空之谈',
    '你的精索比较的松弛，但是你的阴囊发育不良刚好弥补了你的精索的松弛，如果你在我们这边做手术治疗你的阴囊的发育不良，那你的睾丸走路的时候可能会像拨浪鼓一样打来打去',
    '如果恁无法亲力亲为建议去点个滑蛋饭请高手厨师给恁做一份大餐避免您的睾丸承受生命无法承受之重',
    '您的幽默玩笑使我的睾丸在一普朗克时间内旋转了两周半并最终以布朗运动姿态在空中划出美丽的弧线',
    '贵睾在男性整形医院里恐怕得开出 114514 张整形报告和 1919810 张切片验证',
    '呵呵其实我比较喜欢直接烧成骨灰混一起这样就永远不会分开了',
    '你的 ADHD 导致你的丢包率有点高，但是你的 ASD 弥补了一部分。如果做社会化训练，就会显得你的丢包率更高，可能会有一些事情完全忘记的情况。现在最好的办法就是，在做社会化训练的同时，给你开一些哌甲酯',
    '请继续搬运此类内容 这是我了解人类文明的唯一渠道',
    '再见了美丽的数学，像是你这种曲线我估计我都记不住多久吧',
    '再见了 J 小弟，我会怀念小时候和你一起随便写点啥敲回车就能写出个 Java 程序的日子的',
    '所以如果你每次起飞都想一下老母可能就会被纳入弗洛伊德的分析范畴',
    '不好意思，我想问一下，就是咱们群有性处理委员吗？我看到漫画里都有的，打扰见谅',
    '前半句我认，后半条我不接，你骂我那句我接住了，稳稳接住，不是躲，也不是硬抗，是先把它接下来再说。被骂之后，小脑袋会晕乎乎的——这个反应我记下了，是真的晕，不是装的。然后呢，我会生气，气完了会委屈，委屈这东西最麻烦，它不吵不闹，就搁在心里放着，放着放着就沉下去了。',
    '我用 JAVA☕ 重写了自己的基因组现在我的 DNA 里没有 98% 的垃圾了——因为垃圾回收器（GC）每隔五分钟就会让我心跳暂停（Stop-the-World）一次来清理它们 💯!!!我的免疫系统封装得严丝合缝，结果遇到普通感冒时直接抛出了一个 NullPointerException，当场休克 🔥，现在细胞不再直接合成蛋白质，而是先实例化一个 AbstractProteinFactoryBuilder，再通过依赖注入交给核糖体 ☕',
    '我用 LEAN 📐 重写了自己的基因组，现在我的 DNA 里不是 98% 的垃圾，而是整整 98% 的 sorry，剩下 2% 还在等 Mathlib 合并 PR 💯!!!我的免疫系统经过了严格的形式化验证，逻辑上绝对不可能生病——代价是我在现实世界里根本无法运行 🔥，现在 DNA 不再转录出具体的蛋白质，而是直接证明了“存在一个满足生命公理的蛋白质”（noncomputable）📐',
    '打开cubk博客的一普朗克时间内就会被破绷笑到阴茎痉挛直接潮平两岸阔风正一帆悬开始 5 纳秒一次射精直接精尽人亡',
    '我用 RUST🦀 重写了自己的基因组，现在我的 DNA 里不是 98% 的垃圾，而是整整 💯!!!我的免疫系统安全得连内存都管得住，我居然把自己传染上了 HIV🔥，现在 DNA 不再从细胞里复制，而是直接移到目标蛋白质上 🦀',
    '第二天：和女人做爱太爽了，我不想切了',
    '不行啊，gpt 没有这种包裹感，玩 gpt 像是在草一块钢板',
    '萝莉控控到最后其实就是玩电，火电比较燥，风电比较柔，水电包裹感强，核电就有点刺痛',
    'gemini 就像是史莱姆裹几把，别的模型还在砂纸磨包皮的时候，gemini 都能钻你马艳丽',
    '哈哈67 six seven~~🔥🔥',
    '把几块砂纸贴一起也不过是换个形状磨几把',
  ],
})

const canvas = ref<HTMLCanvasElement>()
let ro: ResizeObserver | null = null
let timer: ReturnType<typeof setTimeout> | null = null
let stopped = false

function mulberry32(a: number) {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const CJK = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]/
const SEPARATORS = /[\s\-_./+&:·]/

/** 折行最小单位：CJK 单字成块；拉丁词在 camelCase / 数字边界再切 */
function tokenize(text: string): string[] {
  const tokens: string[] = []
  let buf = ''
  const flush = () => { if (buf) { tokens.push(buf); buf = '' } }
  for (const ch of [...text]) {
    if (CJK.test(ch)) { flush(); tokens.push(ch); continue }
    if (SEPARATORS.test(ch)) {
      if (buf) { buf += ch; flush() } else tokens.push(ch)
      continue
    }
    const prev = buf.at(-1)
    const camelBreak = prev && /[a-z]/.test(prev) && /[A-Z]/.test(ch)
    const digitBreak = prev && /[A-Za-z]/.test(prev) && /\d/.test(ch)
    if (buf && (camelBreak || digitBreak)) flush()
    buf += ch
  }
  flush()
  return tokens
}

/** 有效长度：CJK/全角算 1，拉丁算 0.55 —— 用来给长句降字号 */
function effectiveLength(text: string) {
  let n = 0
  for (const ch of [...text]) n += CJK.test(ch) ? 1 : 0.55
  return n
}

function setFont(ctx: CanvasRenderingContext2D, size: number) {
  ctx.font = `600 ${size}px ui-sans-serif, system-ui, sans-serif`
}

/**
 * 折行：budget 由调用方随机生成，所以同一句话每次断点不同（"随机换行"）。
 * 优先在空白/标点/camelCase 处断，单个超长 token 才硬切。
 */
function wrapLines(ctx: CanvasRenderingContext2D, text: string, size: number, budget: number): string[] {
  setFont(ctx, size)
  const lines: string[] = []
  let line = ''
  for (const token of tokenize(text)) {
    const candidate = line + token
    if (line && ctx.measureText(candidate).width > budget) {
      lines.push(line.trimEnd())
      line = token
    } else {
      line = candidate
    }
    while (line.length > 1 && ctx.measureText(line).width > budget * 1.35) {
      let cut = line.length - 1
      while (cut > 1 && ctx.measureText(line.slice(0, cut)).width > budget) cut--
      lines.push(line.slice(0, cut))
      line = line.slice(cut)
    }
  }
  if (line.trim()) lines.push(line.trimEnd())
  return lines.length ? lines : [text]
}

interface Block {
  lines: string[]
  size: number
  x: number
  y: number
  w: number
  h: number
  rotate: boolean
}

function draw() {
  const el = canvas.value
  const parent = el?.parentElement
  if (!el || !parent || stopped) return
  const W = parent.clientWidth
  const H = parent.clientHeight
  if (!W || !H) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  el.width = Math.round(W * dpr)
  el.height = Math.round(H * dpr)
  const ctx = el.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = props.color

  const rnd = mulberry32(20260101)
  const maxSize = Math.min(10 + props.weightFactor * 5.5, W * 0.055)
  const minSize = 11
  const gap = Math.max(6, props.gridSize * 0.5)

  // 长句先放（更难塞），短句填空
  const items = props.words.filter(Boolean)
    .map((w) => ({ w, len: effectiveLength(w) }))
    .sort((a, b) => b.len - a.len)

  const blocks: Block[] = []
  const placed: { x: number; y: number; w: number; h: number }[] = []
  const hits = (r: { x: number; y: number; w: number; h: number }) =>
    placed.some((p) =>
      r.x < p.x + p.w + gap && r.x + r.w + gap > p.x &&
      r.y < p.y + p.h + gap && r.y + r.h + gap > p.y)

  for (const item of items) {
    // 字号：随机 × 长度惩罚，长句自动变细
    const t = rnd() ** 1.8
    const lenPenalty = Math.min(1, Math.pow(14 / Math.max(14, item.len), 0.55))
    let size = Math.max(minSize, maxSize * (0.55 + 0.45 * t) * lenPenalty)

    for (let shrink = 0; shrink < 6; shrink++) {
      const budget = Math.max(size * 3, W * (0.14 + rnd() * 0.16))
      const lines = wrapLines(ctx, item.w, size, budget)
      setFont(ctx, size)
      const lineH = size * 1.12
      const w = Math.max(...lines.map((l) => ctx.measureText(l).width))
      const h = lineH * lines.length

      if (w > W * 0.4 || h > H * 0.34) { size *= 0.8; continue }

      const rotate = lines.length === 1 && item.len <= 10 && rnd() < props.rotateRatio
      const bw = rotate ? h : w
      const bh = rotate ? w : h
      const margin = 10

      let ok = false
      for (let attempt = 0; attempt < 800; attempt++) {
        const theta = attempt * 0.52 + rnd() * 0.35
        const r = 2.6 * Math.sqrt(attempt) * 5 + attempt * 0.3
        const x = W / 2 + Math.cos(theta) * r * 1.3
        const y = H / 2 + Math.sin(theta) * r * 0.82
        const rect = { x: x - bw / 2, y: y - bh / 2, w: bw, h: bh }
        if (rect.x < margin || rect.y < margin || rect.x + bw > W - margin || rect.y + bh > H - margin) continue
        if (hits(rect)) continue
        placed.push(rect)
        blocks.push({ lines, size, x, y, w, h, rotate })
        ok = true
        break
      }
      if (ok) break
      size *= 0.85
      if (size < minSize * 0.85) break
    }
  }

  for (const b of blocks) {
    const lineH = b.size * 1.12
    ctx.save()
    ctx.translate(b.x, b.y)
    if (b.rotate) ctx.rotate(Math.PI / 2)
    setFont(ctx, b.size)
    const top = -((b.lines.length - 1) * lineH) / 2
    b.lines.forEach((line, i) => ctx.fillText(line, 0, top + i * lineH))
    ctx.restore()
  }
}

onMounted(async () => {
  // Suspense 边界下 mounted 早于 DOM 插入，模板 ref 这时还是 null
  await nextTick()
  draw()
  ro = new ResizeObserver(() => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(draw, 200)
  })
  if (canvas.value?.parentElement) ro.observe(canvas.value.parentElement)
})

onBeforeUnmount(() => {
  stopped = true
  if (timer) clearTimeout(timer)
  ro?.disconnect()
})
</script>

<template>
  <canvas ref="canvas" class="block size-full" aria-hidden="true" />
</template>
