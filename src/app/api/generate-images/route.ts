import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const outputDir = path.join(process.cwd(), 'public', 'images', 'projects');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const imagePrompts = [
  {
    name: 'hero-drone',
    prompt: 'Ultra modern luxury residential complex at dusk, drone aerial photography, dramatic evening lighting, glass and steel architecture, city skyline in background, cinematic, premium quality, professional architectural photography',
    size: '1440x800'
  },
  {
    name: 'project-luxury-villa',
    prompt: 'Contemporary luxury villa with infinity pool, minimalist design, floor to ceiling glass walls, night time with warm interior lighting, reflection on pool, premium architectural photography, ultra high detail',
    size: '1344x768'
  },
  {
    name: 'project-commercial',
    prompt: 'Modern glass office building, downtown corporate headquarters, sunset golden hour, sleek modernist architecture, reflection on glass facade, professional architectural photography',
    size: '1344x768'
  },
  {
    name: 'project-renovation',
    prompt: 'Luxury modern interior renovation, open plan living space, polished concrete floors, large windows, minimalist furniture, warm lighting, high-end residential design, professional interior photography',
    size: '1344x768'
  },
  {
    name: 'project-architectural',
    prompt: 'Bold contemporary architectural masterpiece, concrete and glass, geometric forms, dramatic shadow and light, modern art museum, professional architectural photography, ultra premium',
    size: '1344x768'
  },
  {
    name: 'construction-site',
    prompt: 'Modern construction site at night, illuminated by construction lights, steel beams and concrete structure, drone view, professional photography, cinematic lighting',
    size: '1440x800'
  }
];

export async function POST() {
  try {
    const zai = await ZAI.create();
    const generatedImages = [];

    for (const imageConfig of imagePrompts) {
      const response = await zai.images.generations.create({
        prompt: imageConfig.prompt,
        size: imageConfig.size
      });

      const imageBase64 = response.data[0].base64;
      const buffer = Buffer.from(imageBase64, 'base64');

      const filename = `${imageConfig.name}.png`;
      const filepath = path.join(outputDir, filename);
      fs.writeFileSync(filepath, buffer);

      generatedImages.push({
        name: imageConfig.name,
        url: `/images/projects/${filename}`
      });

      console.log(`✓ Generated: ${filename}`);
    }

    return NextResponse.json({
      success: true,
      images: generatedImages
    });
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// GET to check if images exist
export async function GET() {
  const images = imagePrompts.map(img => ({
    name: img.name,
    url: `/images/projects/${img.name}.png`,
    exists: fs.existsSync(path.join(outputDir, `${img.name}.png`))
  }));

  return NextResponse.json({ images });
}
