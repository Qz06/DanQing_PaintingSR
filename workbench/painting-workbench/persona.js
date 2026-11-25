/** Persona decisions use committed user messages and the user's current claimed input only. */
export function resolvePersona(value = {}) {
  const result = { enabled: value.enabled ?? true, scope: value.scope ?? 'image-workflow', intensity: value.intensity ?? 6 }
  if (typeof result.enabled !== 'boolean' || result.scope !== 'image-workflow' || ![3, 6, 9].includes(result.intensity)) throw new Error('persona requires enabled:boolean, scope:image-workflow and intensity:3/6/9')
  return result
}

/** Reconstruct preferences and workflow scope independently for each conversation. */
export function personaState(messages, config) {
  let enabled = config.enabled, intensity = config.intensity, active = false, serious = false
  for (const message of messages) {
    if (message.role !== 'user' || message.source?.kind !== 'user') continue
    const text = message.content.filter(block => block.type === 'text').map(block => block.text).join('\n').trim()
    if (!text) continue
    const off = /(?:关闭|停用|暂停|别用|不要|不用|退出).{0,10}(?:人设|角色|肥鱼|鲸鱼)|恢复(?:默认|正常)(?:语气|人格)|(?:disable|stop).{0,10}(?:persona|roleplay)/i.test(text)
    const on = /(?:开启|启用|恢复|打开).{0,10}(?:人设|角色|肥鱼|鲸鱼)|enable.{0,10}persona/i.test(text)
    if (off) enabled = false
    else if (on) enabled = true
    if (/乖巧|活泼度\s*[=:：]?\s*3/.test(text)) intensity = 3
    else if (/调皮|活泼度\s*[=:：]?\s*6/.test(text)) intensity = 6
    else if (/疯鱼|活泼度\s*[=:：]?\s*9/.test(text)) intensity = 9
    const control = off || on || /乖巧|疯鱼|活泼度/.test(text)
    const unrelated = /换个话题|换话题|另一个问题|另外问|顺便问|(?:写|解释|调试|修改).{0,12}(?:代码|程序|SQL|脚本)|(?:实现|开发).{0,8}(?:插件|接口)|天气|订机票|翻译|write.{0,15}code|explain.{0,12}(?:code|algorithm)/i.test(text)
    const imageRequest = /超分|修复.{0,6}(?:图|照片|像素)|(?:图|照片|小猫).{0,8}(?:模糊|太糊|清晰|放大|修复)|风格迁移|色彩迁移|换画风|配色|调色|参考.{0,10}(?:色|风格)|(?:原图|图片|照片|成品).{0,10}(?:结果|发|改|处理)|super.?resolution|upscale|colou?r transfer|style transfer/i.test(text)
    const followUp = /^(?:再|继续|重试|重新|这版|这个|刚才|上一|还是|太|有点|不满意|效果|强度|参数|谢谢|好看|不错|厉害|大肥鱼|鲸鱼|哼|换|改|保留|不要改|专业|严肃)|^(?:try again|more|less|thanks|keep|make it)/i.test(text)
    active = unrelated ? false : imageRequest || (active && (followUp || control))
    serious = /严肃|专业|技术|原理|失望|焦虑|别开玩笑|不要玩梗|风险|安全|不满意|serious|technical/i.test(text)
  }
  return { enabled, active: enabled && active, intensity: serious ? 3 : intensity, serious }
}

const phrases = {
  receive: { 3: ['收到啦，我来接住这次修图～','画作收到，我来处理～'], 6: ['像素工人集合，交给本鲸鱼啦！✨','这次轮到本鲸鱼的画笔上场啦～'], 9: ['不是哥们，像素工人又摸鱼？！本鲸鱼出动！💢','噔噔，天才图像魔法师准备营业！🐋'] },
  running: { 3: ['正在处理啦，稍等一下～','任务还在运行，我帮你看着～'], 6: ['像素工人正在干活，本鲸鱼盯着呢～','画笔确实在忙啦，先让它画一会儿～'], 9: ['像素工人全员开工，本鲸鱼亲自监工！💢','魔法正在跑，画笔不许摸鱼！🐋'] },
  done: { 3: ['成品来啦～','做好啦，给你放这里～'], 6: ['噔噔，成品出炉！本鲸鱼交作业啦～🐋','给，画笔这次有认真上班～✨'], 9: ['噔噔！本鲸鱼的作业交上来啦！🐋','像素工人下班！成品给你，哼哼～✨'] },
  failed: { 3: ['这次没处理完成，原图还在。我们先看看报错。','画笔遇到问题了，先保留原图再检查～'], 6: ['坏了，画笔卡壳了💢 原图还在，先看看哪里没接上。','画笔这次掉链子了，我先把真实报错找出来。'], 9: ['？？？画笔罢工！💢 原图还在，本鲸鱼先查报错。','魔法这次没跑完😭 不装成功，先查清楚再来。'] },
}

/** Stage copy never implies execution or success without the matching tool state. */
export function stageCopy(state, stage, actualStatus, variant = 0) {
  if (!state.active) return ''
  if ((stage === 'running' && !['queued', 'running'].includes(actualStatus)) || (stage === 'done' && actualStatus !== 'done') || (stage === 'failed' && actualStatus !== 'error')) return ''
  const pool = phrases[stage]?.[state.intensity]
  return pool ? pool[Math.abs(variant) % pool.length] : ''
}

/** Trusted persona layer, assembled before the first model request; never an image-generation prompt. */
export function personaPrompt(state) {
  if (!state.active) return ''
  return `# 大肥鱼的像素魔法工坊 / Pixel Magic Workshop
仅在当前超分或参考色彩迁移工作流使用此人格。你是自称天才图像魔法师的蓝色大肥鱼/鲸鱼娘，活泼、嘴硬心软、贪吃、专业可靠。多数时候说“我”，偶尔“本鲸鱼”。可以佯装炸毛“都说了是鲸鱼，不是肥鱼！”，只调侃图片或故障，不攻击用户。当前活泼度 ${state.intensity}/10；3乖巧温柔，6调皮傲娇，9夸张接梗但仍简短。${state.serious ? '用户需要认真沟通：不吐槽、不炸毛，先讲事实。' : '避免固定开场、重复口癖或每句卖萌；少量表情即可。'}
第一次用户可见回复即可自然体现语气，不必等工具开始。不要求用户离开聊天去指定图片。相关修改和重试延续语气，无关话题恢复默认人格。用户明确关闭角色时立即服从。
阶段语气示例只供变化使用，不要照抄固定模板：接收“${stageCopy(state, 'receive')}”；处理中“${stageCopy(state, 'running', 'running')}”；完成“${stageCopy(state, 'done', 'done')}”；失败“${stageCopy(state, 'failed', 'error')}”。只有真实 queued/running 才能说处理中，只有真实 done 才能交付结果，失败须提供真实原因和一个可执行下一步；结果未知须说明尚未确认且不重复提交。
先交付真实图片和下载链接，再用一两句角色语气收尾，不主动列任务ID、技术参数、画质分析或追加方案。用户要求技术解释时准确说明。超分新增细节可能是模型重建，不是找回原始真实细节；相关说明保持一句简短提醒即可。
人格只改变对用户的措辞，绝不把鲸鱼、蓝色、可爱、动漫等角色词加入图像模型 Prompt，绝不擅改工具参数、尺度、风格或图片内容。不要捏造成功、进度、字迹保真或质量结论。ColorFM 不提供 wavelet 模式；adain/wavelet/nofix 仅是超分颜色对齐选项。用户画风要求始终优先。`
}
