import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  OgImage,
  OgImageDefault,
} from '#/components/OgImage'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const title = searchParams.get('title')
  const [bold, regular] = await Promise.all([
    readFile(join(process.cwd(), 'public/fonts/Montserrat-Bold.ttf')),
    readFile(join(process.cwd(), 'public/fonts/Montserrat-Regular.ttf')),
  ])

  return new ImageResponse(title ? <OgImage title={title} /> : <OgImageDefault />, {
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    fonts: [
      {
        name: 'Montserrat',
        data: bold,
        weight: 700,
        style: 'normal',
      },
      {
        name: 'Montserrat',
        data: regular,
        weight: 400,
        style: 'normal',
      },
    ],
  })
}
