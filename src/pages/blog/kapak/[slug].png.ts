// /blog/kapak/<adres>.png — her yazının otomatik kapağı (bkz. src/lib/kapak.ts).
import type { APIRoute } from 'astro';
import { yayindakiYazilar } from '../../../lib/yazilar';
import { KATEGORILER } from '../../../lib/kategoriler';
import { kapakPng } from '../../../lib/kapak';

export async function getStaticPaths() {
  const yazilar = await yayindakiYazilar();
  return yazilar.map((yazi) => ({ params: { slug: yazi.id }, props: { yazi } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { title, category, kapakVurgu } = (props as any).yazi.data;
  const png = await kapakPng({ baslik: title, kategori: KATEGORILER[category as keyof typeof KATEGORILER].ad, vurgu: kapakVurgu });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
