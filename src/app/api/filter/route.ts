import { NextResponse } from 'next/server';
import sharp from 'sharp';

type FilterName = 'original' | 'clarendon' | 'softLight' | 'valencia' | 'sunsetGlow' | 'cinematicFade' | 'pastelGlow' | 'tealOrange' | 'highContrast';

async function applyFilter(buffer: Buffer, filter: FilterName) {
  switch (filter) {
    case 'clarendon':
      return sharp(buffer)
        .modulate({ saturation: 1.1, brightness: 1.05 })
        .linear(1.1, -20)
        .toBuffer();
    case 'valencia':
      return sharp(buffer)
        .modulate({ saturation: 1.08, brightness: 1.05, hue: 20 })
        .toBuffer();
    case 'softLight':
      return sharp(buffer)
        .modulate({ saturation: 1.03, brightness: 1.1 })
        .toBuffer();
    case 'sunsetGlow':
      return sharp(buffer)
        .modulate({ saturation: 1.1, brightness: 1.05, hue: 15 })
        .toBuffer();
    case 'tealOrange':
      return sharp(buffer)
        .modulate({ saturation: 1.15 })
        .toBuffer();
    case 'cinematicFade':
      return sharp(buffer)
        .modulate({ saturation: 0.85, brightness: 1.05 })
        .toBuffer();
    case 'pastelGlow':
      return sharp(buffer)
        .modulate({
          saturation: 1.15,   // tăng nhẹ độ tươi
          brightness: 1.08,   // sáng hơn chút
          hue: 5              // shift nhẹ sang hồng cam
        })
        .linear(1.05, -5)     // tăng tương phản nhẹ
        .composite([{
          input: Buffer.from(`
          <svg width="100%" height="100%">
            <rect width="100%" height="100%" fill="#ffdce6" fill-opacity="0.25"/>
          </svg>
        `),
          blend: 'soft-light'
        }])
        .toBuffer();
    case 'highContrast':
      return sharp(buffer)
        .modulate({ brightness: 1.0, saturation: 1.2 })
        .linear(1.2, -20)
        .toBuffer();
    default:
      return buffer;
  }
}

export async function POST(req: Request) {
  try {
    const { imageBase64, filter } = await req.json();
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');

    const processedBuffer = await applyFilter(buffer, filter);
    const processedBase64 = `data:image/jpeg;base64,${processedBuffer.toString('base64')}`;

    return NextResponse.json({ image: processedBase64 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Error processing image' }, { status: 500 });
  }
}
