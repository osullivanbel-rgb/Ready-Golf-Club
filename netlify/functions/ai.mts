const MAX_REQUEST_BYTES = 6_000_000
const MAX_FILE_BASE64_LENGTH = 5_000_000
const MAX_SYSTEM_LENGTH = 30_000
const MAX_MESSAGE_LENGTH = 8_000
const MAX_MESSAGES = 20

type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}

type MediaInput = {
  mediaType: string
  data: string
}

function jsonResponse(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

function isSameOriginRequest(req: Request) {
  const origin = req.headers.get('origin')
  return !origin || origin === new URL(req.url).origin
}

function isValidBase64(value: unknown): value is string {
  return typeof value === 'string' &&
    value.length > 0 &&
    value.length <= MAX_FILE_BASE64_LENGTH &&
    /^[A-Za-z0-9+/]+={0,2}$/.test(value)
}

function validateMedia(value: unknown, allowedTypes: string[]): MediaInput | null {
  if (!value || typeof value !== 'object') return null
  const media = value as Partial<MediaInput>
  if (!media.mediaType || !allowedTypes.includes(media.mediaType)) return null
  if (!isValidBase64(media.data)) return null
  return { mediaType: media.mediaType, data: media.data }
}

function validateMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length === 0) return null
  const messages = value.slice(-MAX_MESSAGES)
  if (!messages.every(message =>
    message &&
    (message.role === 'user' || message.role === 'assistant') &&
    typeof message.content === 'string' &&
    message.content.length > 0 &&
    message.content.length <= MAX_MESSAGE_LENGTH
  )) return null
  return messages
}

function courseImportPrompt() {
  return `Extract all tee boxes from this golf scorecard. Return JSON only, no preamble, no markdown.

Format:
{
  "name": "Course Name",
  "tees": [
    {
      "colour": "Yellow",
      "totalMetres": 5709,
      "par": 72,
      "ratingMen": 70.5,
      "slopeMen": 129,
      "ratingLadies": null,
      "slopeLadies": null,
      "holes": [{"h":1,"par":5,"m":413,"si":11}]
    }
  ]
}

RULES:
1. Include every tee box with its own hole distances.
2. If tees are numbered, use the number as "colour" exactly as printed.
3. Put clearly labelled men's ratings in ratingMen/slopeMen and ladies' ratings in ratingLadies/slopeLadies.
4. Only assign both men's and ladies' values to one tee when the card explicitly shows both.
5. Use null for unknown values.
6. Distances must be numbers in metres.
7. Each tee must contain 9 or 18 holes, and each hole must contain h, par, m, and si.`
}

function scorecardScanPrompt(holeCount: number) {
  return `Extract the hole-by-hole gross scores for the player shown. Ignore printed par and stroke-index rows.

Return only a JSON object with this shape:
{"player_name":"Name on card","scores":[score1,score2],"total_gross":number}

Use null for missing or unreadable scores. The scores array must contain exactly ${holeCount} entries.`
}

function buildProviderRequest(body: Record<string, unknown>) {
  if (body.mode === 'caddie') {
    const system = typeof body.system === 'string' ? body.system : ''
    const messages = validateMessages(body.messages)
    if (!system || system.length > MAX_SYSTEM_LENGTH || !messages) return null

    const request: Record<string, unknown> = {
      model: 'claude-sonnet-4-6',
      max_tokens: body.useWebSearch === true ? 1024 : 500,
      system,
      messages,
    }
    if (body.useWebSearch === true) {
      request.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: 2 }]
    }
    return request
  }

  if (body.mode === 'course_import') {
    const file = validateMedia(body.file, [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'application/pdf',
    ])
    if (!file) return null
    const blockType = file.mediaType === 'application/pdf' ? 'document' : 'image'
    return {
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      messages: [{
        role: 'user',
        content: [
          { type: blockType, source: { type: 'base64', media_type: file.mediaType, data: file.data } },
          { type: 'text', text: courseImportPrompt() },
        ],
      }],
    }
  }

  if (body.mode === 'scorecard_scan') {
    const image = validateMedia(body.image, ['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
    const holeCount = Number(body.holeCount)
    if (!image || !Number.isInteger(holeCount) || (holeCount !== 9 && holeCount !== 18)) return null
    return {
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: image.mediaType, data: image.data } },
          { type: 'text', text: scorecardScanPrompt(holeCount) },
        ],
      }],
    }
  }

  return null
}

export default async function handler(req: Request) {
  if (req.method !== 'POST') return jsonResponse({ error: { message: 'Method not allowed' } }, 405)
  if (!isSameOriginRequest(req)) return jsonResponse({ error: { message: 'Forbidden' } }, 403)

  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > MAX_REQUEST_BYTES) {
    return jsonResponse({ error: { message: 'Upload is too large' } }, 413)
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return jsonResponse({ error: { message: 'Invalid JSON request' } }, 400)
  }

  const providerRequest = buildProviderRequest(body)
  if (!providerRequest) return jsonResponse({ error: { message: 'Invalid AI request' } }, 400)

  const gatewayBaseUrl = process.env.NETLIFY_AI_GATEWAY_BASE_URL
  const gatewayKey = process.env.NETLIFY_AI_GATEWAY_KEY
  const anthropicBaseUrl = process.env.ANTHROPIC_BASE_URL
  const anthropicKey = process.env.ANTHROPIC_API_KEY
  const providerConfig = gatewayBaseUrl && gatewayKey
    ? {
        url: `${gatewayBaseUrl}/anthropic/v1/messages`,
        authorization: { Authorization: `Bearer ${gatewayKey}` },
      }
    : anthropicBaseUrl && anthropicKey
      ? {
          url: `${anthropicBaseUrl}/v1/messages`,
          authorization: { 'x-api-key': anthropicKey },
        }
      : null

  if (!providerConfig) {
    return jsonResponse({ error: { message: 'AI service is not configured' } }, 503)
  }

  try {
    const response = await fetch(providerConfig.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...providerConfig.authorization,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(providerRequest),
      signal: AbortSignal.timeout(45_000),
    })

    const data = await response.json().catch(() => null) as null | {
      content?: unknown
      stop_reason?: unknown
      error?: { message?: string }
    }

    if (!response.ok || !data) {
      console.error('AI Gateway request failed', { status: response.status })
      return jsonResponse({ error: { message: 'AI request failed. Please try again.' } }, 502)
    }

    return jsonResponse({
      content: Array.isArray(data.content) ? data.content : [],
      stop_reason: typeof data.stop_reason === 'string' ? data.stop_reason : null,
    })
  } catch (error) {
    console.error('AI Gateway request error', {
      name: error instanceof Error ? error.name : 'UnknownError',
    })
    return jsonResponse({ error: { message: 'AI service is temporarily unavailable' } }, 503)
  }
}

export const config = {
  path: '/api/ai',
  method: 'POST',
}
